<?php

namespace App\Http\Controllers;

use App\Models\Sessionrecrutement;
use Illuminate\Foundation\Auth\Access\AuthorizesRequests;
use Illuminate\Foundation\Validation\ValidatesRequests;
use Illuminate\Routing\Controller as BaseController;
use Illuminate\Foundation\Bus\DispatchesJobs;
use Mail;

abstract class Controller extends BaseController
{

    use AuthorizesRequests, DispatchesJobs, ValidatesRequests;

    public function sendError($message) {
        $message = $message->all();
        $response['error'] = "validation_error";
        $response['message'] = $message;
        $response['status'] = 404;
        return Response($response, 200);
    }

    public function verifierRole($roleuser,$roleautorise){
        if ($roleuser==$roleautorise) {
            # code...
        }
        
    }

    public function sendErrorMessages($message) {
        $message = $message->all();
        $response['messages'] = $message;
        return Response($response, 200);
    }

    public function send_code_confirmation_inscription_mail($mail_header,$subject,$to_mail){
        
        Mail::send('verificationEmailinscription', $mail_header, function ($message)
         use ($subject,$to_mail) {
            $message->from(env('MAIL_USERNAME'), env('APP_NAME'));
            $message->subject($subject);
            $message->to($to_mail);
        });

    }

    public function send_code_modificationemail_mail($mail_header,$subject,$to_mail){
        
        Mail::send('modificationemailVerification', $mail_header, function ($message)
         use ($subject,$to_mail) {
            $message->from(env('MAIL_USERNAME'), env('APP_NAME'));
            $message->subject($subject);
            $message->to($to_mail);
        });

    }

    public function send_code_connexion_mail($mail_header,$subject,$to_mail){
        
        Mail::send('connexionCompte', $mail_header, function ($message)
         use ($subject,$to_mail) {
            $message->from(env('MAIL_USERNAME'), env('APP_NAME'));
            $message->subject($subject);
            $message->to($to_mail);
        });

    }

    public function verifierConcoursencharge($code,$concoursencharge){
        $concourstrouve=false;
        for ($i=0; $i <count($concoursencharge) ; $i++) { 
            if($concoursencharge[$i]->code==$code){
                $concourstrouve=true;
            }
        }
        if ($concourstrouve==true) {
            return true;
        }
        return false;
    }

    public function genererCodeAleatoire($longueur)
    {
        $caracteres = '0123456789abcdefghijklmnopqrstuvwxyz';
        $longueurMax = strlen($caracteres);
        $chaineAleatoire = '';
        for ($i = 0; $i < $longueur; $i++)
        {
        $chaineAleatoire .= $caracteres[rand(0, $longueurMax - 1)];
        }
        return $chaineAleatoire;
    }

    public function genererCodeUrlgenere($longueur)
    {
        $caracteres = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJLMNOPQRSTUVWXYZ';
        $longueurMax = strlen($caracteres);
        $chaineAleatoire = '';
        for ($i = 0; $i < $longueur; $i++)
        {
        $chaineAleatoire .= $caracteres[rand(0, $longueurMax - 1)];
        }
        return $chaineAleatoire;
    }

    public function genererCodeAleatoireChainecaractere($longueur)
    {
        $caracteres = 'abcdefghijklmnopqrstuvwxyz';
        $longueurMax = strlen($caracteres);
        $chaineAleatoire = '';
        for ($i = 0; $i < $longueur; $i++)
        {
        $chaineAleatoire .= $caracteres[rand(0, $longueurMax - 1)];
        }
        return $chaineAleatoire;
    }

    public function genererCodePasswordReinitialisation($longueur)
    {
        $caracteres = '0123456789';
        $longueurMax = strlen($caracteres);
        $chaineAleatoire = '';
        for ($i = 0; $i < $longueur; $i++)
        {
        $chaineAleatoire .= $caracteres[rand(0, $longueurMax - 1)];
        }
        return $chaineAleatoire;
    }

    public function genererCodeNumerique($longueur)
    {
        $caracteres = '0123456789';
        $longueurMax = strlen($caracteres);
        $chaineAleatoire = '';
        for ($i = 0; $i < $longueur; $i++)
        {
        $chaineAleatoire .= $caracteres[rand(0, $longueurMax - 1)];
        }
        return $chaineAleatoire;
    }

    public function genererCodeAlphanumerique($longueur)
    {
        $caracteres = '0123456789ABCDEFGHIJKLMNOPQRSTVWXYZ';
        $longueurMax = strlen($caracteres);
        $chaineAleatoire = '';
        for ($i = 0; $i < $longueur; $i++)
        {
        $chaineAleatoire .= $caracteres[rand(0, $longueurMax - 1)];
        }
        return $chaineAleatoire;
    }

    public function genererMatricule($ordre)
    {
        $matrcilue="";
        $nombrezerochaine="";
        $sessionrecrutement=Sessionrecrutement::where('mode',1)->orderBy('cree_le','DESC')->first();
        $prefixmatricule=$sessionrecrutement->code."".substr(explode("-",$sessionrecrutement->datedebut)[0],2,strlen(explode("-",$sessionrecrutement->datedebut)[0]))."".$sessionrecrutement->typesession->code."-";
        
        if(1<=$ordre && $ordre<10){
            $nombrezerochaine="00000";
        }else if(10<=$ordre && $ordre<99){
            $nombrezerochaine="0000";
        }else if(99<=$ordre && $ordre<999){
            $nombrezerochaine="000";
        }else if(999<=$ordre && $ordre<9999){
            $nombrezerochaine="00";
        }else if(9999<=$ordre && $ordre<99999){
            $nombrezerochaine="0";
        }else if(99999<=$ordre && $ordre<999999){
            $nombrezerochaine="";
        }
        $matrcilue= $prefixmatricule.$nombrezerochaine.$ordre;
        return  $matrcilue;
    }

}
