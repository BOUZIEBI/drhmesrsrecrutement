<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Hash;
use Symfony\Component\HttpFoundation\Response;

class ValidateResetPasswordToken
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next)
    {
        $token = $request->route('token');
        $email = $request->query('email');

        if (!$token || !$email) {
            abort(403, 'Lien invalide');
        }

        $record = DB::table('password_reset_tokens')
            ->where('email', $email)
            ->first();

        if (!$record) {
            abort(403, 'Lien expiré ou invalide');
        }

        // Vérifier le token hashé
        if (!Hash::check($token, $record->token)) {
            abort(403, 'Lien expiré ou invalide');
        }

        // Vérifier l’expiration
        $expiresAt = Carbon::parse($record->created_at)
            ->addMinutes(config('auth.passwords.users.expire'));

        if (now()->greaterThan($expiresAt)) {
            abort(403, 'Lien expiré');
        }

        return $next($request);
    }
}
