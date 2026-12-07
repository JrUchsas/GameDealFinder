<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\SavedGame;

class WishlistController extends Controller
{
    /**
     * Get all saved games for the authenticated user.
     */
    public function getSavedGames()
    {
        $userId = (string) auth()->id();
        $games = SavedGame::where('user_id', $userId)->get();
        return response()->json($games);
    }

    /**
     * Add a game to the wishlist.
     */
    public function saveGame(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'gameId' => 'required|max:64',
            'thumb' => 'nullable|url:http,https|max:500',
        ]);

        $userId = (string) auth()->id();
        $gameId = (string) $validated['gameId'];
        $title = trim((string) $validated['title']);
        $thumb = (string) ($validated['thumb'] ?? '');

        $existing = SavedGame::where('user_id', $userId)
            ->where(function ($query) use ($gameId, $title) {
                $query->where('game_id', $gameId)
                      ->orWhere('title', $title);
            })
            ->first();

        if ($existing) {
            return response()->json(['error' => 'Game already saved'], 400);
        }

        $savedGame = SavedGame::create([
            'user_id' => $userId,
            'game_id' => $gameId,
            'title' => $title,
            'thumb' => $thumb,
        ]);

        return response()->json($savedGame, 201);
    }

    /**
     * Remove a game from the wishlist.
     */
    public function removeSavedGame($gameId)
    {
        $gameId = (string) $gameId;
        if ($gameId === '' || mb_strlen($gameId) > 64) {
            return response()->json(['error' => 'Invalid game identifier'], 400);
        }

        $userId = (string) auth()->id();
        SavedGame::where('user_id', $userId)
            ->where('game_id', $gameId)
            ->delete();

        return response()->json(['message' => 'Game removed from saved list']);
    }

    /**
     * Get preferences for the authenticated user.
     */
    public function getPreferences()
    {
        $user = auth()->user();
        return response()->json([
            'language' => $user->language ?? 'en',
            'currency' => $user->currency ?? 'USD',
        ]);
    }

    /**
     * Update user preferences.
     */
    public function updatePreferences(Request $request)
    {
        $validated = $request->validate([
            'language' => 'nullable|string|in:en,es',
            'currency' => 'nullable|string|in:USD,EUR,GBP',
        ]);

        $user = auth()->user();
        if (array_key_exists('language', $validated) && $validated['language'] !== null) {
            $user->language = $validated['language'];
        }
        if (array_key_exists('currency', $validated) && $validated['currency'] !== null) {
            $user->currency = $validated['currency'];
        }
        $user->save();

        return response()->json([
            'language' => $user->language,
            'currency' => $user->currency,
        ]);
    }
}
