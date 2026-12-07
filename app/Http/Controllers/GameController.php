<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;

class GameController extends Controller
{
    private const CHEAPSHARK_API = 'https://www.cheapshark.com/api/1.0';

    private function httpClient()
    {
        return Http::withUserAgent('GameDealFinderApp/1.0 (contact@gamedealfinder.org)')
            ->connectTimeout(5)
            ->timeout(10);
    }

    private function logProxyException(string $context, \Throwable $e)
    {
        // Redact any API key query parameter if present in exception messages.
        $safeMessage = preg_replace('/([?&]key=)[^&\s]+/i', '$1[REDACTED]', $e->getMessage());
        Log::warning($context, ['error' => $safeMessage]);
    }

    /**
     * Render the homepage.
     */
    public function index()
    {
        return Inertia::render('Home');
    }

    /**
     * Render the Freebies page.
     */
    public function freebies()
    {
        return Inertia::render('Freebies');
    }

    /**
     * Proxy: Fetch all stores from CheapShark.
     */
    public function getStores()
    {
        try {
            $response = $this->httpClient()->get(self::CHEAPSHARK_API . '/stores');
            return response()->json($response->json(), $response->status());
        } catch (\Exception $e) {
            $this->logProxyException('Failed to fetch stores', $e);
            return response()->json(['error' => 'Failed to fetch stores'], 500);
        }
    }

    /**
     * Proxy: Search games by title from CheapShark.
     */
    public function searchGames(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:200',
        ]);

        try {
            $response = $this->httpClient()->get(self::CHEAPSHARK_API . '/games', [
                'title' => $validated['title'],
            ]);
            return response()->json($response->json(), $response->status());
        } catch (\Exception $e) {
            $this->logProxyException('Failed to search games', $e);
            return response()->json(['error' => 'Failed to search games'], 500);
        }
    }

    /**
     * Proxy: Fetch deals from CheapShark with validated allowlisted filters.
     */
    public function getDeals(Request $request)
    {
        $validated = $request->validate([
            'sortBy' => 'nullable|string|in:Deal Rating,Title,Savings,Price,Metacritic,Reviews,Release,Store,recent',
            'upperPrice' => 'nullable|numeric|min:0|max:1000',
            'lowerPrice' => 'nullable|numeric|min:0|max:1000',
            'metacritic' => 'nullable|integer|min:0|max:100',
            'onSale' => 'nullable|in:0,1,true,false',
            'title' => 'nullable|string|max:200',
            'storeID' => ['nullable', 'string', 'max:50', 'regex:/^[0-9,]+$/'],
            'pageNumber' => 'nullable|integer|min:0|max:100',
            'pageSize' => 'nullable|integer|min:1|max:60',
            'desc' => 'nullable|in:0,1',
            'exact' => 'nullable|in:0,1',
        ]);

        $params = array_filter($validated, fn ($value) => $value !== null && $value !== '');

        try {
            $response = $this->httpClient()->get(self::CHEAPSHARK_API . '/deals', $params);
            return response()->json($response->json(), $response->status());
        } catch (\Exception $e) {
            $this->logProxyException('Failed to fetch deals', $e);
            return response()->json(['error' => 'Failed to fetch deals'], 500);
        }
    }

    /**
     * Proxy: Fetch deals for a specific game ID from CheapShark.
     */
    public function getGameDeals($id)
    {
        if (!preg_match('/^[a-zA-Z0-9_-]{1,32}$/', (string) $id)) {
            return response()->json(['error' => 'Invalid game identifier'], 400);
        }

        try {
            $response = $this->httpClient()->get(self::CHEAPSHARK_API . '/games', [
                'id' => (string) $id,
            ]);
            return response()->json($response->json(), $response->status());
        } catch (\Exception $e) {
            $this->logProxyException('Failed to fetch game deals', $e);
            return response()->json(['error' => 'Failed to fetch game deals'], 500);
        }
    }

    /**
     * Proxy: Fetch active giveaways from GamerPower.
     */
    public function getFreebies()
    {
        try {
            $response = $this->httpClient()->get('https://www.gamerpower.com/api/giveaways');
            return response()->json($response->json(), $response->status());
        } catch (\Exception $e) {
            $this->logProxyException('Failed to fetch freebies', $e);
            return response()->json(['error' => 'Failed to fetch freebies'], 500);
        }
    }

    /**
     * Proxy: Fetch game details and specifications from RAWG.
     */
    public function getRawgDetails($title)
    {
        $title = trim((string) $title);
        if ($title === '' || mb_strlen($title) > 200) {
            return response()->json(['error' => 'Invalid game title'], 400);
        }

        try {
            $apiKey = config('services.rawg.key');
            if (!$apiKey || $apiKey === 'your_rawg_api_key') {
                return response()->json(['error' => 'RAWG API configuration missing'], 500);
            }

            $searchResponse = $this->httpClient()->get('https://api.rawg.io/api/games', [
                'search' => $title,
                'key' => $apiKey,
            ]);

            $results = $searchResponse->json()['results'] ?? [];
            if (empty($results)) {
                return response()->json(['error' => 'Game not found on RAWG'], 404);
            }

            $gameId = (int) ($results[0]['id'] ?? 0);
            if ($gameId <= 0) {
                return response()->json(['error' => 'Game not found on RAWG'], 404);
            }

            $detailResponse = $this->httpClient()->get("https://api.rawg.io/api/games/{$gameId}", [
                'key' => $apiKey,
            ]);

            return response()->json($detailResponse->json(), $detailResponse->status());
        } catch (\Exception $e) {
            $this->logProxyException('Failed to fetch system requirements', $e);
            return response()->json(['error' => 'Failed to fetch system requirements'], 500);
        }
    }

    /**
     * Proxy: Fetch crack status from CrackWatcher with intelligent core title extraction.
     */
    public function getCrackStatus($title)
    {
        $title = trim((string) $title);
        if ($title === '' || mb_strlen($title) > 200) {
            return response()->json(['error' => 'Invalid game title'], 400);
        }

        try {
            $cleanSearchTitle = preg_replace('/[™®©]/u', '', $title);

            $response = $this->httpClient()->get('https://crackwatcher.com/api/v1/games', [
                'search' => $cleanSearchTitle,
            ]);

            $data = $response->json()['data'] ?? [];

            if (empty($data)) {
                $coreTitle = preg_replace('/\b(DIRECTORS?|CUT|GOTY|GAME OF THE YEAR|DELUXE|ULTIMATE|ENHANCED|REMASTERED|REMAKE|EDITION)\b/i', '', $cleanSearchTitle);
                $coreTitle = trim(preg_replace('/\s+/', ' ', $coreTitle));

                if (!empty($coreTitle) && $coreTitle !== $cleanSearchTitle) {
                    $response = $this->httpClient()->get('https://crackwatcher.com/api/v1/games', [
                        'search' => $coreTitle,
                    ]);
                    $data = $response->json()['data'] ?? [];
                }
            }

            if (empty($data)) {
                return response()->json(null);
            }

            $crackedMatch = null;
            $partialMatch = null;
            $cleanS = strtolower(preg_replace('/[^a-z0-9]/', '', $title));

            foreach ($data as $game) {
                $gTitle = strtolower($game['title'] ?? '');
                $cleanG = preg_replace('/[^a-z0-9]/', '', $gTitle);

                if ($cleanG === $cleanS || str_contains($cleanG, $cleanS) || str_contains($cleanS, $cleanG)) {
                    if (!empty($game['is_cracked'])) {
                        $crackedMatch = $game;
                        break;
                    }
                    if (!$partialMatch) {
                        $partialMatch = $game;
                    }
                }
            }

            $result = $crackedMatch ?? $partialMatch ?? $data[0];
            return response()->json($result);
        } catch (\Exception $e) {
            $this->logProxyException('Failed to fetch crack status', $e);
            return response()->json(['error' => 'Failed to fetch crack status'], 500);
        }
    }
}
