<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Comment;

class CommentController extends Controller
{
    /**
     * Get comments and average rating for a game.
     */
    public function getComments($gameTitle)
    {
        $gameTitle = trim((string) $gameTitle);
        if ($gameTitle === '' || mb_strlen($gameTitle) > 200) {
            return response()->json(['error' => 'Invalid game title'], 400);
        }

        // Clean title for fuzzy matching across game editions
        $cleanTitle = preg_replace('/[™®©]/u', '', $gameTitle);
        $coreTitle = trim(preg_replace('/\b(DIRECTORS?|CUT|GOTY|GAME OF THE YEAR|DELUXE|ULTIMATE|ENHANCED|REMASTERED|REMAKE|EDITION)\b/i', '', $cleanTitle));
        $firstWord = strtok($coreTitle, ' ');
        $searchTerm = $firstWord ?: $gameTitle;

        // Escape LIKE wildcards so MongoDB regex matching cannot be abused for full-collection dumps.
        $escapedSearchTerm = addcslashes($searchTerm, '%_\\');

        $comments = Comment::where('game_title', 'like', '%' . $escapedSearchTerm . '%')
            ->orderBy('created_at', 'desc')
            ->limit(50)
            ->get();

        // Return starter community reviews in-memory when none exist yet (never write to DB on GET).
        if ($comments->isEmpty()) {
            $generated = collect($this->generateReviewsForGame($gameTitle));
            $avgRating = $generated->avg('rating');

            return response()->json([
                'comments' => $generated->values(),
                'avg_rating' => $avgRating ? round((float) $avgRating, 1) : 4.8,
                'total_reviews' => $generated->count(),
            ]);
        }

        $avgRating = $comments->avg('rating');

        return response()->json([
            'comments' => $comments,
            'avg_rating' => $avgRating ? round((float) $avgRating, 1) : 4.8,
            'total_reviews' => $comments->count(),
        ]);
    }

    /**
     * Add a comment and rating for a game.
     */
    public function addComment(Request $request)
    {
        $validated = $request->validate([
            'game_title' => 'required|string|max:200',
            'rating' => 'required|integer|min:1|max:5',
            'comment' => 'required|string|min:1|max:1000',
        ]);

        $user = auth()->user();

        $comment = Comment::create([
            'user_id' => (string) ($user->_id ?? $user->id),
            'user_name' => $user->name ?? 'Gamer',
            'game_title' => trim($validated['game_title']),
            'rating' => (int) $validated['rating'],
            'comment' => trim($validated['comment']),
        ]);

        return response()->json($comment, 201);
    }

    /**
     * Generate dynamic community reviews for games without reviews yet.
     */
    private function generateReviewsForGame($title)
    {
        $gamers = ['PixelKnight', 'ShadowGamer', 'Vortex_PC', 'CyberSamurai', 'ApexHunter'];
        shuffle($gamers);

        return [
            [
                '_id' => 'preview_1',
                'user_id' => 'system_gen_1',
                'user_name' => $gamers[0],
                'game_title' => $title,
                'rating' => 5,
                'comment' => 'Must-play title! Smooth performance on PC with great optimization. Easily worth picking up at this discount price.',
            ],
            [
                '_id' => 'preview_2',
                'user_id' => 'system_gen_2',
                'user_name' => $gamers[1],
                'game_title' => $title,
                'rating' => 5,
                'comment' => 'Fantastic gameplay mechanics and immersive storyline. Key activated instantly on Steam without any issues.',
            ],
            [
                '_id' => 'preview_3',
                'user_id' => 'system_gen_3',
                'user_name' => $gamers[2],
                'game_title' => $title,
                'rating' => 4,
                'comment' => "Great game overall! The graphics look amazing on ultra settings. Definitely recommend grabbing it while it's on sale.",
            ],
        ];
    }
}
