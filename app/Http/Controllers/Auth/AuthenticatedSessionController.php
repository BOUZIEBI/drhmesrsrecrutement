<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Http\Requests\Auth\LoginRequest;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use App\Models\User;
use App\Models\Concourslance;
use Illuminate\Validation\ValidationException;
use App\Http\Resources\ConcourslanceResource;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Redirect;
use Inertia\Inertia;
use Inertia\Response;

class AuthenticatedSessionController extends Controller
{
    /**
     * Display the login view.
     */
    public function create(): Response
    {
        return Inertia::render('Auth/Login', [
            'canResetPassword' => Route::has('password.request'),
            'status' => session('status'),
        ]);
    }


    /**
     * Destroy an authenticated session.
     */
    public function destroy(Request $request)
    {
        
        Auth::guard('web')->logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();
        inertia()->clearHistory();

        return redirect(route('recrutement.connexion'));
   
    }

    public function store(Request $request)
    {
        
        $user=User::where('mode',1)->where('email',$request->email)->first();
        $remember = true;

        if (Auth::attempt(['email' => request('email'), 'password' => request('password') , 'is_active' => 1], $remember)) {
            $request->session()->regenerate();
            if ($user->role->code=="CANDIDAT") {
                return to_route('espace.candidat.index');
            }else if($user->role->code=="CONTROLEUR"){
                return to_route('espace.controleur.index');
            }else if($user->role->code=="ADMINISTRATEUR"){
                return to_route('espace.administrateur.index');
            }else if($user->role->code=="SUPERADMINISTRATEUR"){
                return to_route('espace.administrateur.index');
            }

            // Supprimer toutes les autres sessions
            DB::table('sessions')
            ->where('user_id', Auth::id())
            ->where('id', '!=', session()->getId())
            ->delete();

        }
        throw ValidationException::withMessages([
            'erorConnexion' => "Echec de connexion, les paramètres sont incorrects." ,
        ]);

      
    }


}
