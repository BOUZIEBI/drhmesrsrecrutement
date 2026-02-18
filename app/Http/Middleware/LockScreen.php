<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Redirect;
use Symfony\Component\HttpFoundation\Response;

class LockScreen
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next)
    {
      
        
        if (auth()->check()) {
         
            $timeout = 120 * 60; // 120 minutes
            $lastActivity = session('last_activity');
           
            if ($lastActivity && ( ( time() - $lastActivity ) > $timeout ) ) {
                Auth::guard('web')->logout();
                $request->session()->invalidate();
                $request->session()->regenerateToken();
                return redirect(route('recrutement.connexion'));
            }
           
            session(['last_activity' => time()]);
        }
        
        return $next($request);
        
    }
}
