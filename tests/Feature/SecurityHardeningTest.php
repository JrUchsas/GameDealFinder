<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Support\Facades\Http;
use Tests\TestCase;

class SecurityHardeningTest extends TestCase
{
    public function test_security_headers_are_attached_to_responses(): void
    {
        $response = $this->get('/');

        $response->assertStatus(200);
        $response->assertHeader('X-Content-Type-Options', 'nosniff');
        $response->assertHeader('X-Frame-Options', 'SAMEORIGIN');
        $response->assertHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
        $response->assertHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    }

    public function test_deals_proxy_validates_and_allowlists_query_parameters(): void
    {
        Http::fake([
            'https://www.cheapshark.com/api/1.0/deals*' => Http::response([['gameID' => '1', 'title' => 'Portal 2']], 200),
        ]);

        $invalid = $this->getJson('/api/deals?sortBy=evilParam&upperPrice=-10');
        $invalid->assertStatus(422);

        $valid = $this->getJson('/api/deals?sortBy=Price&upperPrice=20&metacritic=80&onSale=1&injected=bad');
        $valid->assertStatus(200);

        Http::assertSent(function ($request) {
            return str_contains($request->url(), 'sortBy=Price')
                && str_contains($request->url(), 'upperPrice=20')
                && !str_contains($request->url(), 'injected=bad');
        });
    }

    public function test_game_deals_rejects_invalid_identifier(): void
    {
        $response = $this->getJson('/api/games/invalid$id!bad');
        $response->assertStatus(400);
    }

    public function test_rawg_proxy_never_leaks_api_key_or_raw_exception_details(): void
    {
        config(['services.rawg.key' => 'super_secret_rawg_key_123']);

        Http::fake([
            'https://api.rawg.io/*' => function () {
                throw new \RuntimeException('cURL error: https://api.rawg.io/api/games?key=super_secret_rawg_key_123 failed');
            },
        ]);

        $response = $this->getJson('/api/games/details/Portal');
        $response->assertStatus(500);
        $response->assertJson(['error' => 'Failed to fetch system requirements']);
        $this->assertStringNotContainsString('super_secret_rawg_key_123', $response->getContent());
    }

    public function test_wishlist_and_preferences_reject_unsafe_urls_and_unlisted_values(): void
    {
        $user = new User([
            'name' => 'Test Player',
            'email' => 'player@example.com',
        ]);
        $user->_id = '507f1f77bcf86cd799439011';

        // Unauthenticated requests are rejected
        $this->postJson('/api/user/saved-games', [
            'gameId' => '123',
            'title' => 'Test Game',
        ])->assertStatus(401);

        // Authenticated request with javascript: thumb URL is rejected
        $badThumb = $this->actingAs($user)->postJson('/api/user/saved-games', [
            'gameId' => '123',
            'title' => 'Test Game',
            'thumb' => 'javascript:alert(1)',
        ]);
        $badThumb->assertStatus(422)->assertJsonValidationErrors('thumb');

        // Unlisted language/currency values are rejected
        $badPrefs = $this->actingAs($user)->putJson('/api/user/preferences', [
            'language' => 'xx',
            'currency' => 'BTC',
        ]);
        $badPrefs->assertStatus(422)->assertJsonValidationErrors(['language', 'currency']);
    }

    public function test_comments_reject_overlong_titles_and_unauthenticated_posts(): void
    {
        $longTitle = str_repeat('a', 205);
        $this->getJson('/api/comments/' . $longTitle)->assertStatus(400);

        $this->postJson('/api/comments', [
            'game_title' => 'Portal 2',
            'rating' => 5,
            'comment' => 'Great game',
        ])->assertStatus(401);
    }
}
