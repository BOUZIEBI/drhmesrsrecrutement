<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;
use Illuminate\Support\Facades\Redirect;
use Illuminate\Support\Facades\Session;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class EspaceadministrateurMiddleware
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next)
    {
      
        if ( ( Auth::user()->role->code === "ADMINISTRATEUR" || Auth::user()->role->code === "SUPERADMINISTRATEUR" ) ) {
            // Optionally, you can redirect to a specific page or return a 403 response
            return $next($request);
        }
        return Inertia::render('PageError');
    }
}
