<?php

namespace App\Http\Controllers;

use App\Http\Requests\ProfileUpdateRequest;
use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Redirect;
use App\Http\Resources\UserResource;
use App\Http\Resources\PostulationResource;
use App\Http\Resources\SessionrecrutementResource;
use App\Http\Services\GenerationmatriculeService;
use App\Models\Sessionrecrutement;
use App\Models\Demandemanuscritecandidature;
use App\Models\Extraitactenaissance;
use App\Models\Certificatnationalite;
use App\Http\Services\Constants;
use Illuminate\Support\Facades\Storage;
use App\Models\Photocandidat;
use App\Models\Acteindividualite;
use App\Models\Casierjudiciaire;
use App\Models\Cartecmu;
use App\Models\Photocopielegalisebac;
use App\Models\Curriculumvitae;
use App\Models\Certificatdenonbegaiement;
use App\Models\Photocopielegalisediplome_post_bac;
use App\Models\Attestationequivalence_diplome_obtenu_etranger;
use App\Models\Attestation_homogation_diplome_obtenu_etablissementprive;
use App\Models\Photocopie_cni;
use App\Models\Copie_chaque_publication_scientifique;
use App\Models\Extrait_acte_mariage;
use App\Models\Exemplaire_these;
use App\Models\Resume_en_francais;
use App\Models\Titre_travaux;
use App\Models\Naturepieceidentite; 
use App\Models\Situationmatrimoniale;
use App\Models\Typerecrutement;
use App\Models\Concourslance;
use App\Http\Resources\DisciplineResource;
use App\Http\Resources\TypeconcoursResource;
use App\Http\Resources\CandidatResource;
use App\Http\Resources\PaysuemoaResource;
use App\Http\Resources\ConcourslanceResource;
use App\Models\Emploi;
use App\Models\Grade;
use App\Models\Handicap;
use App\Models\Candidatsessionprecedente;
use Illuminate\Support\Facades\Session;
use App\Models\Typeconcours;
use App\Models\Domainereesao;
use App\Models\Discipline;
use App\Models\Specialite;
use App\Models\Candidat;
use App\Models\Pays;
use App\Models\Paysuemoa;
use App\Models\Nationalite;
use App\Models\Moyenpaiement;
use App\Models\Informationpaiement;
use App\Models\Inscription;
use App\Models\Postulation;
use App\Models\Typediplome;
use App\Models\User;
use Inertia\Inertia;
use Inertia\Response;
use PDF;
use Image;
use DB;


class MesdossierControleur extends Controller
{

    // Le constructeur de la classe
    public function __construct()
    {
        // Code à exécuter lors de l'instanciation de la classe
        
    }

    public function chargerdocuments(Request $request){
        $user=Auth::user();
        $sessionrecrutement=Sessionrecrutement::where('mode',1)->orderBy('cree_le','ASC')->first();
        $concoursrecemmentlance=Concourslance::where('mode',1)->where('is_active',1)->orderBy('cree_le','DESC')->first();
       
        return Inertia::render('Recrutement/Espacecandidat/EspacecandidatChargermesdocuments', [
            'currentPage'=>"CHANGERMESDOCUMENTS",
            'utilisateurConnecte'=>new UserResource($user),
            'sessionrecrutement'=>new SessionrecrutementResource($sessionrecrutement),
            'enregistrement_effectue_avec_succee'=>$request->session()->get("enregistrement_effectue_avec_succee"),
            'concourslance'=>$concoursrecemmentlance?new ConcourslanceResource($concoursrecemmentlance):null,
        ]);

    }

     public function choisirdocument(Request $request){
       
        if (  $request->doc=="photocandidat" || $request->doc=="titre_travaux" || $request->doc=="copie_chaque_publication_scientifique" || $request->doc=="resume_en_francais" || $request->doc=="exemplaire_these" || $request->doc=="certificatdenonbegaiement" || $request->doc=="extrait_acte_mariage" || $request->doc=="photocopie_cni" || $request->doc=="attestation_homogation_diplome_obtenu_etablissementprive" || $request->doc=="attestationequivalence_diplome_obtenu_etranger" || $request->doc==="photocopielegalisediplome_post_bac" || $request->doc=="photocopielegalisebac" || $request->doc=="curriculumvitae" || $request->odc=="certificatdenonbegaiement" || $request->doc=="casierjudiciaire" || $request->doc=="acteindividualite" || $request->doc==="demandemanuscrite" || $request->doc=="extraitactenaissance" || $request->doc=="certificatnationalite" || $request->doc=="cartecmu") {
           
        }else{
            return Inertia::render('PageError');
        }

        $user=Auth::user();
        $sessionrecrutement=Sessionrecrutement::where('mode',1)->orderBy('cree_le','ASC')->first();
        $concoursrecemmentlance=Concourslance::where('mode',1)->where('is_active',1)->orderBy('cree_le','DESC')->first();
       
        if ($request->doc=="photocandidat") {
            return Inertia::render('Recrutement/Espacecandidat/EspacecandidatChoixphotocandidat', [
                'currentPage'=>"CHANGERMESDOCUMENTS",
                'utilisateurConnecte'=>new UserResource($user),
                'codedocument'=>$request->doc,
                'enregistrement_effectue_avec_succee'=>$request->session()->get("enregistrement_effectue_avec_succee"),
                'concourslance'=>$concoursrecemmentlance?new ConcourslanceResource($concoursrecemmentlance):null,
            ]);
        }
        return Inertia::render('Recrutement/Espacecandidat/EspacecandidatChoixdudocument', [
            'currentPage'=>"CHANGERMESDOCUMENTS",
            'utilisateurConnecte'=>new UserResource($user),
            'codedocument'=>$request->doc,
            'enregistrement_effectue_avec_succee'=>$request->session()->get("enregistrement_effectue_avec_succee"),
            'concourslance'=>$concoursrecemmentlance?new ConcourslanceResource($concoursrecemmentlance):null,
        ]);

    }

    public function store(Request $request){
      
        $user=Auth::user();
        $sessionrecrutement=Sessionrecrutement::where('mode',1)->orderBy('cree_le','ASC')->first();
         $enregistrement_effectue_avec_succee = "";

        if ($request->codedocument=="photocandidat") {
           $photocandidat_file = $request->file('fichierselectionne');

            $filePath = null;

            if ( $request->has('fichierselectionne') && $photocandidat_file ) {
            
                if($user->path){
                    Storage::disk('public')->delete($user->path);
                }
                $filePath = $photocandidat_file->store('images', 'public');
                
                $codegeneresansextension=$this->genererCodeUrlgenere(12);
                $codegenerewithextension=$codegeneresansextension.'.'.$photocandidat_file->extension();

                $filename=$photocandidat_file->getClientOriginalName();
                
                DB::beginTransaction();
                try {
                    
                    $photocandidat_create=Photocandidat::create([
                        'filename'=>$filename,
                        'extension'=>$photocandidat_file->extension(),
                        'code'=>$codegeneresansextension,
                        'url'=>"photo_candidat_".$codegeneresansextension,
                        'thumb_url'=>"photo_candidat",
                        'thumb_path'=>null,
                        'taille'=>$photocandidat_file->getSize(),
                        'cree_le'=>now(),
                        'modifie_le'=>now(),
                        'cree_par'=>null,
                        'modifie_par'=>null,
                        'mode'=>1,
                        'user_id'=>$user->id,
                        'path' =>  $filePath,
                    ]);

                    DB::commit();
                    if ( is_object($photocandidat_create) ) {
                        $enregistrement_effectue_avec_succee="Enregistrement effectue avec succès";
                    }
                } catch (\Exception $e) {
                    DB::rollback();
                }

            }
        }
        
        if ($request->codedocument=="demandemanuscrite") {
            $demandemanuscritecandidature_file = $request->file('fichierselectionne');
            if ( $request->has('fichierselectionne') && $demandemanuscritecandidature_file ) {
                
                $codegeneresansextension=$this->genererCodeNumerique(12);
                $codegenerewithextension=$codegeneresansextension.'.'. $demandemanuscritecandidature_file->extension();
                
                $filename= $demandemanuscritecandidature_file->getClientOriginalName();
                $code_time=time();
                
                DB::beginTransaction();
                try {
                    $demandemanuscritecandidature_create=Demandemanuscritecandidature::create([
                        'filename'=>$filename,
                        'extension'=>$demandemanuscritecandidature_file->extension(),
                        'url'=>"demande_manuscrite_candidature_".$code_time.".pdf",
                        'thumb_url'=>"Demande_manuscrite_candidature_".$code_time.".".$demandemanuscritecandidature_file->extension(),
                        'thumb_path'=>"demande_manuscrite_candidature",
                        'code'=>$codegeneresansextension,
                        'taille'=>$demandemanuscritecandidature_file->getSize(),
                        'cree_le'=>now(),
                        'modifie_le'=>now(),
                        'cree_par'=>$user->nom." ".$user->prenoms,
                        'modifie_par'=>$user->nom." ".$user->prenoms,
                        'mode'=>1,
                        'user_id'=>$user->id,
                        'path' => $demandemanuscritecandidature_file->storeAs('uploads', $codegenerewithextension,'private'),
                    ]);
                    DB::commit();
                    if ( is_object($demandemanuscritecandidature_create) ) {
                        $enregistrement_effectue_avec_succee="Enregistrement effectué avec succès";
                    }
                } catch (\Exception $e) {
                    DB::rollback();
                }

            }
        }
        
        ////////** Enregistrement extrait acte de naissance ou jugement suppletif **//////////
        if ($request->codedocument=="extraitactenaissance"){
            $extraitactenaissance_file = $request->file('fichierselectionne');
            if ( $request->has('fichierselectionne') && $extraitactenaissance_file ) {
                
                $codegeneresansextension=$this->genererCodeNumerique(12);
                $codegenerewithextension=$codegeneresansextension.'.'.$extraitactenaissance_file->extension();
                
                $filename= $extraitactenaissance_file->getClientOriginalName();
                $code_time=time();
                
                DB::beginTransaction();
                try {
                    $extraitactenaissance_create=Extraitactenaissance::create([
                        'filename'=>$filename,
                        'extension'=>$extraitactenaissance_file->extension(),
                        'url'=>"extrait_acte_naissance_".$code_time.".pdf",
                        'thumb_url'=>"extrait_acte_naissance_".$code_time.".".$extraitactenaissance_file->extension(),
                        'thumb_path'=>"extrait_acte_naissance",
                        'code'=>$codegeneresansextension,
                        'taille'=>$extraitactenaissance_file->getSize(),
                        'cree_le'=>now(),
                        'modifie_le'=>now(),
                        'cree_par'=>$user->nom." ".$user->prenoms,
                        'modifie_par'=>$user->nom." ".$user->prenoms,
                        'mode'=>1,
                        'user_id'=>$user->id,
                        'path' => $extraitactenaissance_file->storeAs('uploads', $codegenerewithextension,'private'),
                    ]);
                    DB::commit();
                    if ( is_object($extraitactenaissance_create) ) {
                        $enregistrement_effectue_avec_succee="Enregistrement effectué avec succès";
                    }
                } catch (\Exception $e) {
                    DB::rollback();
                }

            }
        }
        

        /////// ***** Certificat de nationalité *****//////////
        if ($request->codedocument=="certificatnationalite"){
            $certificatnationalite_file = $request->file('fichierselectionne');
            if ( $request->has('fichierselectionne') && $certificatnationalite_file ) {
                
                $codegeneresansextension=$this->genererCodeNumerique(12);
                $codegenerewithextension=$codegeneresansextension.'.'.$certificatnationalite_file->extension();
                
                $filename= $certificatnationalite_file->getClientOriginalName();
                $code_time=time();
                
                DB::beginTransaction();
                try {
                    $certificatnatiobnalite_create=Certificatnationalite::create([
                        'filename'=>$filename,
                        'extension'=>$certificatnationalite_file->extension(),
                        'url'=>"certificat_nationalite_".$code_time.".pdf",
                        'thumb_url'=>"certificat_nationalite_".$code_time.".".$certificatnationalite_file->extension(),
                        'thumb_path'=>"cni_passport_attestation",
                        'code'=>$codegeneresansextension,
                        'taille'=>$certificatnationalite_file->getSize(),
                        'cree_le'=>now(),
                        'modifie_le'=>now(),
                        'cree_par'=>$user->nom." ".$user->prenoms,
                        'modifie_par'=>$user->nom." ".$user->prenoms,
                        'mode'=>1,
                        'user_id'=>$user->id,
                        'path' => $certificatnationalite_file->storeAs('uploads', $codegenerewithextension,'private'),
                    ]);
                    DB::commit();
                    if ( is_object($certificatnatiobnalite_create) ) {
                        $enregistrement_effectue_avec_succee="Enregistrement effectué avec succès";
                    }
                } catch (\Exception $e) {
                    DB::rollback();
                }
                
            }
        }

        /////// ***** Carte CMU *****//////////
        if ($request->codedocument=="cartecmu"){
            $cartecmu_file = $request->file('fichierselectionne');
            if ( $request->has('fichierselectionne') && $cartecmu_file ) {
                
                $codegeneresansextension=$this->genererCodeNumerique(12);
                $codegenerewithextension=$codegeneresansextension.'.'.$cartecmu_file->extension();
                
                $filename= $cartecmu_file->getClientOriginalName();
                $code_time=time();
                
                DB::beginTransaction();
                try {
                    $cartecmu_create=Cartecmu::create([
                        'filename'=>$filename,
                        'extension'=>$cartecmu_file->extension(),
                        'url'=>"carte_cmu_recepisse_denrôlement_ou_attestation_de_droit_".$code_time.".pdf",
                        'thumb_url'=>"carte_cmu_recepisse_denrôlement_ou_attestation_de_droit_".$code_time.".".$cartecmu_file->extension(),
                        'thumb_path'=>"cmu",
                        'code'=>$codegeneresansextension,
                        'taille'=>$cartecmu_file->getSize(),
                        'cree_le'=>now(),
                        'modifie_le'=>now(),
                        'cree_par'=>$user->nom." ".$user->prenoms,
                        'modifie_par'=>$user->nom." ".$user->prenoms,
                        'mode'=>1,
                        'user_id'=>$user->id,
                        'path' => $cartecmu_file->storeAs('uploads', $codegenerewithextension,'private'),
                    ]);

                    DB::commit();
                    if ( is_object($cartecmu_create) ) {
                        $enregistrement_effectue_avec_succee="Enregistrement effectué avec succès";
                    }
                } catch (\Exception $e) {
                    DB::rollback();
                }

            }   
        }

        //////////// ********* acteindividualite ******** //////////// 
        if ($request->codedocument=="acteindividualite"){
            $acteindividualite_file = $request->file('fichierselectionne');
            if ( $request->has('fichierselectionne') && $acteindividualite_file ) {
                
                $codegeneresansextension=$this->genererCodeNumerique(12);
                $codegenerewithextension=$codegeneresansextension.'.'.$acteindividualite_file->extension();
                
                $filename= $acteindividualite_file->getClientOriginalName();
                $code_time=time();
                
                DB::beginTransaction();
                try {
                    $acteindividualite_create=Acteindividualite::create([
                        'filename'=>$filename,
                        'extension'=>$acteindividualite_file->extension(),
                        'url'=>"acte_individualite_".$code_time.".pdf",
                        'thumb_url'=>"acte_individualite_".$code_time.".".$acteindividualite_file->extension(),
                        'thumb_path'=>"acte_individualite",
                        'code'=>$codegeneresansextension,
                        'taille'=>$acteindividualite_file->getSize(),
                        'cree_le'=>now(),
                        'modifie_le'=>now(),
                        'cree_par'=>$user->nom." ".$user->prenoms,
                        'modifie_par'=>$user->nom." ".$user->prenoms,
                        'mode'=>1,
                        'user_id'=>$user->id,
                        'path' => $acteindividualite_file->storeAs('uploads', $codegenerewithextension,'private'),
                    ]);

                    DB::commit();
                    if ( is_object($acteindividualite_create) ) {
                        $enregistrement_effectue_avec_succee="Enregistrement effectué avec succès";
                    }
                } catch (\Exception $e) {
                    DB::rollback();
                }

            }
        }

        //////////// ********* Casier judiciaire ******** ////////////
        if ($request->codedocument=="casierjudiciaire"){
            $casierjudiciaire_file = $request->file('fichierselectionne');
            if ( $request->has('fichierselectionne') && $casierjudiciaire_file ) {
                
                $codegeneresansextension=$this->genererCodeNumerique(12);
                $codegenerewithextension=$codegeneresansextension.'.'.$casierjudiciaire_file->extension();
                
                $filename= $casierjudiciaire_file->getClientOriginalName();
                $code_time=time();
                
                DB::beginTransaction();
                try {
                    $casierjudiciaire_create=Casierjudiciaire::create([
                        'filename'=>$filename,
                        'extension'=>$casierjudiciaire_file->extension(),
                        'url'=>"casier_judiciaire_".$code_time.".pdf",
                        'thumb_url'=>"casier_judiciaire_".$code_time.".".$casierjudiciaire_file->extension(),
                        'thumb_path'=>"casier_judiciaire",
                        'code'=>$codegeneresansextension,
                        'taille'=>$casierjudiciaire_file->getSize(),
                        'cree_le'=>now(),
                        'modifie_le'=>now(),
                        'cree_par'=>$user->nom." ".$user->prenoms,
                        'modifie_par'=>$user->nom." ".$user->prenoms,
                        'mode'=>1,
                        'user_id'=>$user->id,
                        'path' => $casierjudiciaire_file->storeAs('uploads', $codegenerewithextension,'private'),
                    ]);

                    DB::commit();
                    if ( is_object($casierjudiciaire_create) ) {
                        $enregistrement_effectue_avec_succee="Enregistrement effectué avec succès";
                    }
                } catch (\Exception $e) {
                    DB::rollback();
                }
            
            }
        }

        ////////////// ********* certificat de nonbegaiement ********* //////////// 
        if ($request->codedocument=="certificatdenonbegaiement"){
            $certificatdenonbegaiement_file = $request->file('fichierselectionne');
            if ( $request->has('fichierselectionne') && $certificatdenonbegaiement_file ) {
                
                $codegeneresansextension=$this->genererCodeNumerique(12);
                $codegenerewithextension=$codegeneresansextension.'.'.$certificatdenonbegaiement_file->extension();
                
                $filename= $certificatdenonbegaiement_file->getClientOriginalName();
                $code_time=time();
                
                DB::beginTransaction();
                try {
                    $certificatdenonbegaiement_create=Certificatdenonbegaiement::create([
                        'filename'=>$filename,
                        'extension'=>$certificatdenonbegaiement_file->extension(),
                        'url'=>"certificat_de_non_begaiemnet_".$code_time.".pdf",
                        'thumb_url'=>"certificat_de_non_begaiemnet_".$code_time.".".$certificatdenonbegaiement_file->extension(),
                        'thumb_path'=>"certificat_de_non_begaiemnet",
                        'code'=>$codegeneresansextension,
                        'taille'=>$certificatdenonbegaiement_file->getSize(),
                        'cree_le'=>now(),
                        'modifie_le'=>now(),
                        'cree_par'=>$user->nom." ".$user->prenoms,
                        'modifie_par'=>$user->nom." ".$user->prenoms,
                        'mode'=>1,
                        'user_id'=>$user->id,
                        'path' => $certificatdenonbegaiement_file->storeAs('uploads', $codegenerewithextension,'private'),
                    ]);
                    DB::commit();
                    if ( is_object($certificatdenonbegaiement_create) ) {
                        $enregistrement_effectue_avec_succee="Enregistrement effectué avec succès";
                    }
                } catch (\Exception $e) {
                    DB::rollback();
                }

            }

        }
        
        ///////// *********** curriculumvitae ********** /////////////////
        if ($request->codedocument=="curriculumvitae"){
            $curriculumvitae_file = $request->file('fichierselectionne');
            if ( $request->has('fichierselectionne') && $curriculumvitae_file ) {
                
                $codegeneresansextension=$this->genererCodeNumerique(12);
                $codegenerewithextension=$codegeneresansextension.'.'.$curriculumvitae_file->extension();
                
                $filename= $curriculumvitae_file->getClientOriginalName();
                $code_time=time();
                
                DB::beginTransaction();
                try {
                    $curriculumvitae_create=Curriculumvitae::create([
                        'filename'=>$filename,
                        'extension'=>$curriculumvitae_file->extension(),
                        'url'=>"curriculum_vitae_".$code_time.".pdf",
                        'thumb_url'=>"curriculum_vitae_".$code_time.".".$curriculumvitae_file->extension(),
                        'thumb_path'=>"cv",
                        'code'=>$codegeneresansextension,
                        'taille'=>$curriculumvitae_file->getSize(),
                        'cree_le'=>now(),
                        'modifie_le'=>now(),
                        'cree_par'=>$user->nom." ".$user->prenoms,
                        'modifie_par'=>$user->nom." ".$user->prenoms,
                        'mode'=>1,
                        'user_id'=>$user->id,
                        'path' => $curriculumvitae_file->storeAs('uploads', $codegenerewithextension,'private'),
                    ]);
                    DB::commit();
                    if ( is_object($curriculumvitae_create) ) {
                        $enregistrement_effectue_avec_succee="Enregistrement effectué avec succès";
                    }
                } catch (\Exception $e) {
                    DB::rollback();
                }
                
            }
        }

        //////////////// ******** Photocopie légalisée du BAC ou diplôme équivalent au BAC ***** ///////////////
        if ($request->codedocument=="photocopielegalisebac"){
            $photocopielegalisebac_file = $request->file('fichierselectionne');
            if ( $request->has('fichierselectionne') && $photocopielegalisebac_file ) {
                
                $codegeneresansextension=$this->genererCodeNumerique(12);

                $codegenerewithextension=$codegeneresansextension.'.'.$photocopielegalisebac_file->extension();
                
                $filename= $photocopielegalisebac_file->getClientOriginalName();
                $code_time=time();
                
                DB::beginTransaction();
                try {
                    $photocopielegalisebac_create=Photocopielegalisebac::create([
                        'filename'=>$filename,
                        'extension'=>$photocopielegalisebac_file->extension(),
                        'url'=>"Photocopie_legalise_BAC_ou_diplome_equivalent_au_BAC_".$code_time.".pdf",
                        'thumb_url'=>"Photocopie_legalise_BAC_ou_diplome_equivalent_au_BAC_".$code_time.".".$photocopielegalisebac_file->extension(),
                        'thumb_path'=>"bac_legalise_equivalent",
                        'code'=>$codegeneresansextension,
                        'taille'=>$photocopielegalisebac_file->getSize(),
                        'cree_le'=>now(),
                        'modifie_le'=>now(),
                        'cree_par'=>$user->nom." ".$user->prenoms,
                        'modifie_par'=>$user->nom." ".$user->prenoms,
                        'mode'=>1,
                        'user_id'=>$user->id,
                        'path' => $photocopielegalisebac_file->storeAs('uploads', $codegenerewithextension,'private'),
                    ]);
                    DB::commit();
                    if ( is_object($photocopielegalisebac_create) ) {
                        $enregistrement_effectue_avec_succee="Enregistrement effectué avec succès";
                    }
                } catch (\Exception $e) {
                    DB::rollback();
                }

            }
        }

        //////// ********* photocopielegalisediplome_post_bac ****** ///////////////
        if ($request->codedocument=="photocopielegalisediplome_post_bac"){
            $photocopielegalisediplome_post_bac_file = $request->file('fichierselectionne');
            if ( $request->has('fichierselectionne') && $photocopielegalisediplome_post_bac_file ) {
                
                $codegeneresansextension=$this->genererCodeNumerique(12);
                $codegenerewithextension=$codegeneresansextension.'.'.$photocopielegalisediplome_post_bac_file->extension();
                
                $filename= $photocopielegalisediplome_post_bac_file->getClientOriginalName();
                $code_time=time();
                
                DB::beginTransaction();
                try {
                    $photocopielegalisediplome_post_bac_create=Photocopielegalisediplome_post_bac::create([
                        'filename'=>$filename,
                        'extension'=>$photocopielegalisediplome_post_bac_file->extension(),
                        'url'=>"photocopie_legalise_diplome_post_bac_".$code_time.".pdf",
                        'thumb_url'=>"photocopie_legalise_diplome_post_bac_".$code_time.".".$photocopielegalisediplome_post_bac_file->extension(),
                        'thumb_path'=>"diplome",
                        'code'=>$codegeneresansextension,
                        'taille'=>$photocopielegalisediplome_post_bac_file->getSize(),
                        'cree_le'=>now(),
                        'modifie_le'=>now(),
                        'cree_par'=>$user->nom." ".$user->prenoms,
                        'modifie_par'=>$user->nom." ".$user->prenoms,
                        'mode'=>1,
                        'user_id'=>$user->id,
                        'path' => $photocopielegalisediplome_post_bac_file->storeAs('uploads', $codegenerewithextension,'private'),
                    ]);
                    DB::commit();
                    if ( is_object($photocopielegalisediplome_post_bac_create) ) {
                        $enregistrement_effectue_avec_succee="Enregistrement effectué avec succès";
                    }
                } catch (\Exception $e) {
                    DB::rollback();
                }
                
            }
        }

        /////////// **** attestationequivalence_diplome_obtenu_etranger **** ///////////
        if ($request->codedocument=="attestationequivalence_diplome_obtenu_etranger"){
            $attestationequivalence_diplome_obtenu_etranger_file = $request->file('fichierselectionne');
            if ( $request->has('fichierselectionne') && $attestationequivalence_diplome_obtenu_etranger_file ) {
                
                $codegeneresansextension=$this->genererCodeNumerique(12);
                $codegenerewithextension=$codegeneresansextension.'.'.$attestationequivalence_diplome_obtenu_etranger_file->extension();
                
                $filename= $attestationequivalence_diplome_obtenu_etranger_file->getClientOriginalName();
                $code_time=time();
                
                DB::beginTransaction();
                try {
                    $attestationequivalence_diplome_obtenu_etranger_create=Attestationequivalence_diplome_obtenu_etranger::create([
                        'filename'=>$filename,
                        'extension'=>$attestationequivalence_diplome_obtenu_etranger_file->extension(),
                        'url'=>"attestation_equivalence_diplome_obtenu_etranger_".$code_time.".pdf",
                        'thumb_url'=>"attestation_equivalence_diplome_obtenu_etranger_".$code_time.".".$attestationequivalence_diplome_obtenu_etranger_file->extension(),
                        'thumb_path'=>"attestation_equivalence_diplome",
                        'code'=>$codegeneresansextension,
                        'taille'=>$attestationequivalence_diplome_obtenu_etranger_file->getSize(),
                        'cree_le'=>now(),
                        'modifie_le'=>now(),
                        'cree_par'=>$user->nom." ".$user->prenoms,
                        'modifie_par'=>$user->nom." ".$user->prenoms,
                        'mode'=>1,
                        'user_id'=>$user->id,
                        'path' => $attestationequivalence_diplome_obtenu_etranger_file->storeAs('uploads', $codegenerewithextension,'private'),
                    ]);
                    DB::commit();
                    if ( is_object($attestationequivalence_diplome_obtenu_etranger_create) ) {
                        $enregistrement_effectue_avec_succee="Enregistrement effectué avec succès";
                    }
                } catch (\Exception $e) {
                    DB::rollback();
                }
                
            }
        }

        /////// ********* attestation_homogation_diplome_obtenu_etablissementprive ******* /////////
        if ($request->codedocument=="attestation_homogation_diplome_obtenu_etablissementprive"){
            $attestation_homogation_diplome_obtenu_etablissementprive_file = $request->file('fichierselectionne');
            if ( $request->has('fichierselectionne') && $attestation_homogation_diplome_obtenu_etablissementprive_file ) {
                
                $codegeneresansextension=$this->genererCodeNumerique(12);
                $codegenerewithextension=$codegeneresansextension.'.'.$attestation_homogation_diplome_obtenu_etablissementprive_file->extension();
                
                $filename= $attestation_homogation_diplome_obtenu_etablissementprive_file->getClientOriginalName();
                $code_time=time();
                
                DB::beginTransaction();
                try {
                    $attestation_homogation_diplome_obtenu_etablissementprive_create=Attestation_homogation_diplome_obtenu_etablissementprive::create([
                        'filename'=>$filename,
                        'extension'=>$attestation_homogation_diplome_obtenu_etablissementprive_file->extension(),
                        'url'=>"attestation_homologation_diplome_obtenu_etablissementprive_".$code_time.".pdf",
                        'thumb_url'=>"attestation_homologation_diplome_obtenu_etablissementprive_".$code_time.".".$attestation_homogation_diplome_obtenu_etablissementprive_file->extension(),
                        'thumb_path'=>"attestation_homologation_diplome",
                        'code'=>$codegeneresansextension,
                        'taille'=>$attestation_homogation_diplome_obtenu_etablissementprive_file->getSize(),
                        'cree_le'=>now(),
                        'modifie_le'=>now(),
                        'cree_par'=>$user->nom." ".$user->prenoms,
                        'modifie_par'=>$user->nom." ".$user->prenoms,
                        'mode'=>1,
                        'user_id'=>$user->id,
                        'path' => $attestation_homogation_diplome_obtenu_etablissementprive_file->storeAs('uploads', $codegenerewithextension,'private'),
                    ]);
                    DB::commit();
                    if ( is_object($attestation_homogation_diplome_obtenu_etablissementprive_create) ) {
                        $enregistrement_effectue_avec_succee="Enregistrement effectué avec succès";
                    }
                } catch (\Exception $e) {
                    DB::rollback();
                }
                
            }
        }

        ///////// ******* photocopie_cni ****** ///////////
        if ($request->codedocument=="photocopie_cni"){
            $photocopie_cni_file = $request->file('fichierselectionne');
            if ( $request->has('fichierselectionne') && $photocopie_cni_file ) {
                
                $codegeneresansextension=$this->genererCodeNumerique(12);
                $codegenerewithextension=$codegeneresansextension.'.'.$photocopie_cni_file->extension();
                
                $filename= $photocopie_cni_file->getClientOriginalName();
                $code_time=time();
                
                DB::beginTransaction();
                try {
                    $photocopie_cni_create=Photocopie_cni::create([
                        'filename'=>$filename,
                        'extension'=>$photocopie_cni_file->extension(),
                        'url'=>"photocopie_cni_".$code_time.".pdf",
                        'thumb_url'=>"photocopie_cni_".$code_time.".".$photocopie_cni_file->extension(),
                        'thumb_path'=>"cni",
                        'code'=>$codegeneresansextension,
                        'taille'=>$photocopie_cni_file->getSize(),
                        'cree_le'=>now(),
                        'modifie_le'=>now(),
                        'cree_par'=>$user->nom." ".$user->prenoms,
                        'modifie_par'=>$user->nom." ".$user->prenoms,
                        'mode'=>1,
                        'user_id'=>$user->id,
                        'path' => $photocopie_cni_file->storeAs('uploads', $codegenerewithextension,'private'),
                    ]);
                    DB::commit();
                    if ( is_object($photocopie_cni_create) ) {
                        $enregistrement_effectue_avec_succee="Enregistrement effectué avec succès";
                    }
                } catch (\Exception $e) {
                    DB::rollback();
                }
                
            }
        }

        ///////// ******** extrait_acte_mariage ****** ///////////
        if ($request->codedocument=="extrait_acte_mariage"){
            $extrait_acte_mariage_file = $request->file('fichierselectionne');
            if ( $request->has('fichierselectionne') && $extrait_acte_mariage_file ) {
                
                $codegeneresansextension=$this->genererCodeNumerique(12);
                $codegenerewithextension=$codegeneresansextension.'.'.$extrait_acte_mariage_file->extension();
                
                $filename= $extrait_acte_mariage_file->getClientOriginalName();
                $code_time=time();
                
                DB::beginTransaction();
                try {
                    $extrait_acte_mariage_create=Extrait_acte_mariage::create([
                        'filename'=>$filename,
                        'extension'=>$extrait_acte_mariage_file->extension(),
                        'url'=>"extrait_acte_mariage_".$code_time.".pdf",
                        'thumb_url'=>"extrait_acte_mariage_".$code_time.".".$extrait_acte_mariage_file->extension(),
                        'thumb_path'=>"extrait_acte_mariage",
                        'code'=>$codegeneresansextension,
                        'taille'=>$extrait_acte_mariage_file->getSize(),
                        'cree_le'=>now(),
                        'modifie_le'=>now(),
                        'cree_par'=>$user->nom." ".$user->prenoms,
                        'modifie_par'=>$user->nom." ".$user->prenoms,
                        'mode'=>1,
                        'user_id'=>$user->id,
                        'path' => $extrait_acte_mariage_file->storeAs('uploads', $codegenerewithextension,'private'),
                    ]);
                    DB::commit();
                    if ( is_object($extrait_acte_mariage_create) ) {
                        $enregistrement_effectue_avec_succee="Enregistrement effectué avec succès";
                    }
                } catch (\Exception $e) {
                    DB::rollback();
                }
                
            }
        }

        //////// ********** exemplaire_these ********** //////////
        if ($request->codedocument=="exemplaire_these"){
            $exemplaire_these_file = $request->file('fichierselectionne');
            if ( $request->has('fichierselectionne') && $exemplaire_these_file ) {
                
                $codegeneresansextension=$this->genererCodeNumerique(12);
                $codegenerewithextension=$codegeneresansextension.'.'.$exemplaire_these_file->extension();
                
                $filename= $exemplaire_these_file->getClientOriginalName();
                $code_time=time();
                
                DB::beginTransaction();
                try {
                    $exemplaire_these_create=Exemplaire_these::create([
                        'filename'=>$filename,
                        'extension'=>$exemplaire_these_file->extension(),
                        'url'=>"exemplaire_these_".$code_time.".pdf",
                        'thumb_url'=>"exemplaire_these_".$code_time.".".$exemplaire_these_file->extension(),
                        'thumb_path'=>"exemplaire_these",
                        'code'=>$codegeneresansextension,
                        'taille'=>$exemplaire_these_file->getSize(),
                        'cree_le'=>now(),
                        'modifie_le'=>now(),
                        'cree_par'=>$user->nom." ".$user->prenoms,
                        'modifie_par'=>$user->nom." ".$user->prenoms,
                        'mode'=>1,
                        'user_id'=>$user->id,
                        'path' => $exemplaire_these_file->storeAs('uploads', $codegenerewithextension,'private'),
                    ]);
                    DB::commit();
                    if ( is_object($exemplaire_these_create) ) {
                        $enregistrement_effectue_avec_succee="Enregistrement effectué avec succès";
                    }
                } catch (\Exception $e) {
                    DB::rollback();
                }
                
            }
        }

        /////// ******* resume_en_francais *********** ////////////
        if ($request->codedocument=="resume_en_francais"){
            $resume_en_francais_file = $request->file('fichierselectionne');
            if ( $request->has('fichierselectionne') && $resume_en_francais_file ) {
                
                $codegeneresansextension=$this->genererCodeNumerique(12);
                $codegenerewithextension=$codegeneresansextension.'.'.$resume_en_francais_file->extension();
                
                $filename= $resume_en_francais_file->getClientOriginalName();
                $code_time=time();
                
                DB::beginTransaction();
                try {
                    $resume_en_francais_create=Resume_en_francais::create([
                        'filename'=>$filename,
                        'extension'=>$resume_en_francais_file->extension(),
                        'url'=>"resume_en_francais_".$code_time.".pdf",
                        'thumb_url'=>"resume_en_francais_".$code_time.".".$resume_en_francais_file->extension(),
                        'thumb_path'=>"resume_en_francais",
                        'code'=>$codegeneresansextension,
                        'taille'=>$resume_en_francais_file->getSize(),
                        'cree_le'=>now(),
                        'modifie_le'=>now(),
                        'cree_par'=>$user->nom." ".$user->prenoms,
                        'modifie_par'=>$user->nom." ".$user->prenoms,
                        'mode'=>1,
                        'user_id'=>$user->id,
                        'path' => $resume_en_francais_file->storeAs('uploads', $codegenerewithextension,'private'),
                    ]);
                    DB::commit();
                    if ( is_object($resume_en_francais_create) ) {
                        $enregistrement_effectue_avec_succee="Enregistrement effectué avec succès";
                    }
                } catch (\Exception $e) {
                    DB::rollback();
                }
                
            }
        }
        

        ///////// ******* copie_chaque_publication_scientifique ********* //////////
        if ($request->codedocument=="copie_chaque_publication_scientifique"){
            $copie_chaque_publication_scientifique_file = $request->file('fichierselectionne');
            if ( $request->has('fichierselectionne') && $copie_chaque_publication_scientifique_file ) {
                
                $codegeneresansextension=$this->genererCodeNumerique(12);
                $codegenerewithextension=$codegeneresansextension.'.'.$copie_chaque_publication_scientifique_file->extension();
                
                $filename= $copie_chaque_publication_scientifique_file->getClientOriginalName();
                $code_time=time();
                
                DB::beginTransaction();
                try {
                    $copie_chaque_publication_scientifique_create=Copie_chaque_publication_scientifique::create([
                        'filename'=>$filename,
                        'extension'=>$copie_chaque_publication_scientifique_file->extension(),
                        'url'=>"copie_chaque_publication_scientifique_".$code_time.".pdf",
                        'thumb_url'=>"copie_chaque_publication_scientifique_".$code_time.".".$copie_chaque_publication_scientifique_file->extension(),
                        'thumb_path'=>"publication_scientifique",
                        'code'=>$codegeneresansextension,
                        'taille'=>$copie_chaque_publication_scientifique_file->getSize(),
                        'cree_le'=>now(),
                        'modifie_le'=>now(),
                        'cree_par'=>$user->nom." ".$user->prenoms,
                        'modifie_par'=>$user->nom." ".$user->prenoms,
                        'mode'=>1,
                        'user_id'=>$user->id,
                        'path' => $copie_chaque_publication_scientifique_file->storeAs('uploads', $codegenerewithextension,'private'),
                    ]);
                    DB::commit();
                    if ( is_object($copie_chaque_publication_scientifique_create) ) {
                        $enregistrement_effectue_avec_succee="Enregistrement effectué avec succès";
                    }
                } catch (\Exception $e) {
                    DB::rollback();
                }
                
            }
        }

        ///////// ******* titre_travaux ********* //////////
        if ($request->codedocument=="titre_travaux"){
            $titre_travaux_file = $request->file('fichierselectionne');
            if ( $request->has('fichierselectionne') && $titre_travaux_file ) {
                
                $codegeneresansextension=$this->genererCodeNumerique(12);
                $codegenerewithextension=$codegeneresansextension.'.'.$titre_travaux_file->extension();
                
                $filename= $titre_travaux_file->getClientOriginalName();
                $code_time=time();
                
                DB::beginTransaction();
                try {
                    $titre_travaux_create=Titre_travaux::create([
                        'filename'=>$filename,
                        'extension'=>$titre_travaux_file->extension(),
                        'url'=>"titre_travaux_".$code_time.".pdf",
                        'thumb_url'=>"titre_travaux_".$code_time.".".$titre_travaux_file->extension(),
                        'thumb_path'=>"titres_travaux",
                        'code'=>$codegeneresansextension,
                        'taille'=>$titre_travaux_file->getSize(),
                        'cree_le'=>now(),
                        'modifie_le'=>now(),
                        'cree_par'=>$user->nom." ".$user->prenoms,
                        'modifie_par'=>$user->nom." ".$user->prenoms,
                        'mode'=>1,
                        'user_id'=>$user->id,
                        'path' => $titre_travaux_file->storeAs('uploads', $codegenerewithextension,'private'),
                    ]);
                    DB::commit();
                    if ( is_object($titre_travaux_create) ) {
                        $enregistrement_effectue_avec_succee="Enregistrement effectué avec succès";
                    }
                } catch (\Exception $e) {
                    DB::rollback();
                }
                
            }
        }

        return redirect()->route('espace.candidat.changerdocuments')->with('enregistrement_effectue_avec_succee',$enregistrement_effectue_avec_succee);

    }

    public function voirapercu(Request $request){
       
        $apercu_trouve=null;
        $lienpath=null;
        $lien_genere=null;
        $demandemanuscritecandidature_trouve=Demandemanuscritecandidature::where('mode',1)->where('url',$request->nomfichier)->first();
        if( is_object($demandemanuscritecandidature_trouve) && Auth::user()->id==$demandemanuscritecandidature_trouve->user_id){
            if ($user=Auth::user()->demandemanuscritecandidature) {
                $lienpath=Auth::user()->demandemanuscritecandidature->path;
            }
            $apercu_trouve="trouvé ok";
        }
        
        $extraitactenaissance_trouve=Extraitactenaissance::where('mode',1)->where('url',$request->nomfichier)->first();
        if( !is_object($extraitactenaissance_trouve) || Auth::user()->id==$extraitactenaissance_trouve->user_id){
            if ($user=Auth::user()->extraitactenaissance) {
                $lienpath=Auth::user()->extraitactenaissance->path;
            }
            $apercu_trouve="trouvé ok";
        }

        /////// ********** Voir aperçu du Certificat de nationalite ******** /////////
        $certificatnationalite_trouve=Certificatnationalite::where('mode',1)->where('url',$request->nomfichier)->first();
        if( !is_object($certificatnationalite_trouve) || Auth::user()->id==$certificatnationalite_trouve->user_id){
            if ($user=Auth::user()->certificatnationalite) {
                $lienpath=Auth::user()->certificatnationalite->path;
            }
            $apercu_trouve="trouvé ok";
        }

        /////// ********** Voir aperçu du Carte cmu ******** /////////
        $cartecmu_trouve=Cartecmu::where('mode',1)->where('url',$request->nomfichier)->first();
        if( !is_object($cartecmu_trouve) || Auth::user()->id==$cartecmu_trouve->user_id){
            if ($user=Auth::user()->cartecmu) {
                $lienpath=Auth::user()->cartecmu->path;
            }
            $apercu_trouve="trouvé ok";
        }

        /////// ********** Voir aperçu de l'acte d'individualité ******** /////////
        $acte_individualite_trouve=Acteindividualite::where('mode',1)->where('url',$request->nomfichier)->first();
        if( !is_object($acte_individualite_trouve) || Auth::user()->id==$acte_individualite_trouve->user_id){
            if ($user=Auth::user()->acteindividualite) {
                $lienpath=Auth::user()->acteindividualite->path;
            }
            $apercu_trouve="trouvé ok";
        }

        /////// ********** Voir aperçu du casier judiciaire ******** /////////
        $casier_judiciaire_trouve=Casierjudiciaire::where('mode',1)->where('url',$request->nomfichier)->first();
        if( !is_object($casier_judiciaire_trouve) || Auth::user()->id==$casier_judiciaire_trouve->user_id){
            if ($user=Auth::user()->casierjudiciaire) {
                $lienpath=Auth::user()->casierjudiciaire->path;
            }
            $apercu_trouve="trouvé ok";
        }

        //////// ******* Certificatdenonbegaiement ******* //////////// 
        $certificatdenonbegaiement_trouve=Certificatdenonbegaiement::where('mode',1)->where('url',$request->nomfichier)->first();
        if( !is_object($certificatdenonbegaiement_trouve) || Auth::user()->id==$certificatdenonbegaiement_trouve->user_id){
            if ($user=Auth::user()->certificatdenonbegaiement) {
                $lienpath=Auth::user()->certificatdenonbegaiement->path;
            }
            $apercu_trouve="trouvé ok";
        }

        ///////// ***** curriculumvitae ********* ////////
        $curriculumvitae_trouve=Curriculumvitae::where('mode',1)->where('url',$request->nomfichier)->first();
        if( !is_object($curriculumvitae_trouve) || Auth::user()->id==$curriculumvitae_trouve->user_id){
            if ($user=Auth::user()->curriculumvitae) {
                $lienpath=Auth::user()->curriculumvitae->path;
            }
            $apercu_trouve="trouvé ok";
        }

        ////// ******* photocopielegalisebac ****** //////////
        $photocopielegalisebac_trouve=Photocopielegalisebac::where('mode',1)->where('url',$request->nomfichier)->first();
        if( !is_object($photocopielegalisebac_trouve) || Auth::user()->id==$photocopielegalisebac_trouve->user_id){
            if ($user=Auth::user()->photocopielegalisebac) {
                $lienpath=Auth::user()->photocopielegalisebac->path;
            }
            $apercu_trouve="trouvé ok";
        }

        //////// ********* Photocopielegalisediplome_post_bac ********* ///////
        $photocopielegalisediplome_post_bac_trouve=Photocopielegalisediplome_post_bac::where('mode',1)->where('url',$request->nomfichier)->first();
        if( !is_object($photocopielegalisediplome_post_bac_trouve) || Auth::user()->id==$photocopielegalisediplome_post_bac_trouve->user_id){
            if ($user=Auth::user()->photocopielegalisediplomepostbac) {
                $lienpath=Auth::user()->photocopielegalisediplomepostbac->path;
            }
            $apercu_trouve="trouvé ok";
        }

        //////// ********* Attestationequivalence_diplome_obtenu_etranger ********* ///////
        $attestationequivalence_diplome_obtenu_etranger_trouve=Attestationequivalence_diplome_obtenu_etranger::where('mode',1)->where('url',$request->nomfichier)->first();
        if( !is_object($attestationequivalence_diplome_obtenu_etranger_trouve) || Auth::user()->id==$attestationequivalence_diplome_obtenu_etranger_trouve->user_id){
            if ($user=Auth::user()->attestationequivalencediplomeobtenuetranger) {
                $lienpath=Auth::user()->attestationequivalencediplomeobtenuetranger->path;
            }
            $apercu_trouve="trouvé ok";
        }

        ////////// **** attestation_homogation_diplome_obtenu_etablissementprive ******** /////
        $attestation_homogation_diplome_obtenu_etablissementprive_trouve=Attestation_homogation_diplome_obtenu_etablissementprive::where('mode',1)->where('url',$request->nomfichier)->first();
        if( !is_object($attestation_homogation_diplome_obtenu_etablissementprive_trouve) || Auth::user()->id==$attestation_homogation_diplome_obtenu_etablissementprive_trouve->user_id){
            if ($user=Auth::user()->attestationhomologationdiplomeobtenuetablissementprive) {
                $lienpath=Auth::user()->attestationhomologationdiplomeobtenuetablissementprive->path;
            }
            $apercu_trouve="trouvé ok";
        }

        ////////// **** Photocopie de la CNI ******** /////
        $photocopie_cni_trouve=Photocopie_cni::where('mode',1)->where('url',$request->nomfichier)->first();
        if( !is_object($photocopie_cni_trouve) || Auth::user()->id==$photocopie_cni_trouve->user_id){
            if ($user=Auth::user()->photocopiecni) {
                $lienpath=Auth::user()->photocopiecni->path;
            }
            $apercu_trouve="trouvé ok";
        }

        ///////// ****** Extrait_acte_mariage ******** //////////
        $extrait_acte_mariage_trouve=Extrait_acte_mariage::where('mode',1)->where('url',$request->nomfichier)->first();
        if( !is_object($extrait_acte_mariage_trouve) || Auth::user()->id==$extrait_acte_mariage_trouve->user_id){
            if ($user=Auth::user()->extraitactemariage) {
                $lienpath=Auth::user()->extraitactemariage->path;
            }
            $apercu_trouve="trouvé ok";
        }

        ///////// ****** Exemplaire thse ou memoire ******** //////////
        $exemplaire_these_trouve=Exemplaire_these::where('mode',1)->where('url',$request->nomfichier)->first();
        if( !is_object($exemplaire_these_trouve) || Auth::user()->id==$exemplaire_these_trouve->user_id){
            if ($user=Auth::user()->exemplairethese) {
                $lienpath=Auth::user()->exemplairethese->path;
            }
            $apercu_trouve="trouvé ok";
        }

        ////////////// ********** Resume_en_francais ******** /////////////
        $resume_en_francais_trouve=Resume_en_francais::where('mode',1)->where('url',$request->nomfichier)->first();
        if( !is_object($resume_en_francais_trouve) || Auth::user()->id==$resume_en_francais_trouve->user_id){
            if ($user=Auth::user()->resumeenfrancais) {
                $lienpath=Auth::user()->resumeenfrancais->path;
            }
            $apercu_trouve="trouvé ok";
        }

        /////////// ********* Copie_chaque_publication_scientifique ************ ///////////////
        $copie_chaque_publication_scientifique_trouve=Copie_chaque_publication_scientifique::where('mode',1)->where('url',$request->nomfichier)->first();
        if( !is_object($copie_chaque_publication_scientifique_trouve) || Auth::user()->id==$copie_chaque_publication_scientifique_trouve->user_id){
            if ($user=Auth::user()->copiechaquepublicationscientifique) {
                $lienpath=Auth::user()->copiechaquepublicationscientifique->path;
            }
            $apercu_trouve="trouvé ok";
        }

        //////// ********* Titre_travaux ********** //////////////
        $titre_travaux_trouve=Titre_travaux::where('mode',1)->where('url',$request->nomfichier)->first();
        if( !is_object( $titre_travaux_trouve) || Auth::user()->id==$titre_travaux_trouve->user_id){
            if ($user=Auth::user()->titretravaux) {
                $lienpath=Auth::user()->titretravaux->path;
            }
            $apercu_trouve="trouvé ok";
        }
        
        if (!$apercu_trouve) {
            return Inertia::render('PageError');
        }
       
        if (!$lienpath) {
            return redirect()->route('espace.candidat.changerdocuments');
        }
        $lien_genere=Storage::temporaryUrl($lienpath, now()->addHour());
        return Inertia::render('Recrutement/Espacecandidat/Apercufichier', [
            'currentPage'=>"CHANGERMESDOCUMENTS",
            'lienpath'=>$lien_genere
        ]);
    }

    public function supprimerfichier(Request $request){
       
        $message_suppression_fichier=null;
        if ($request->nomfichier=="photo_candidat") {
            $photocandidat_trouve=Photocandidat::where('mode',1)->where('code',$request->codefichier)->first();
           
            if (is_object($photocandidat_trouve)) {
                Storage::disk('public')->delete($photocandidat_trouve->path);
                $photocandidat_trouve->delete();
                $statut_suppression=true;
                $message_suppression_fichier="Photo supprimée avec succès";
            }
        }else if($request->nomfichier=="demande_manuscrite_candidature"){
            $demandemanuscritecandidature_trouve=Demandemanuscritecandidature::where('mode',1)->where('code',$request->codefichier)->first();
            if (is_object($demandemanuscritecandidature_trouve)) {
                if (Storage::disk('private')->exists($demandemanuscritecandidature_trouve->path)) {
                    Storage::disk('private')->delete($demandemanuscritecandidature_trouve->path);
                    $demandemanuscritecandidature_trouve->delete();
                }
                $statut_suppression=true;
                $message_suppression_fichier="Demande manuscrite de candidature supprimée avec succès";
            }
        }else if($request->nomfichier=="extrait_acte_naissance_jugement_suppletif"){
            $extraitactenaissance_trouve=Extraitactenaissance::where('mode',1)->where('code',$request->codefichier)->first();
            if (is_object($extraitactenaissance_trouve)) {
                if (Storage::disk('private')->exists($extraitactenaissance_trouve->path)) {
                    Storage::disk('private')->delete($extraitactenaissance_trouve->path);
                    $extraitactenaissance_trouve->delete();
                }
                $statut_suppression=true;
                $message_suppression_fichier="Extrait d'acte de naissance ou jegement supplétif supprimé avec succès";
            }
        }else if($request->nomfichier=="certificat_nationalite"){
            $certificatnationalite_trouve=Certificatnationalite::where('mode',1)->where('code',$request->codefichier)->first();
            if (is_object($certificatnationalite_trouve)) {
                if (Storage::disk('private')->exists($certificatnationalite_trouve->path)) {
                    Storage::disk('private')->delete($certificatnationalite_trouve->path);
                    $certificatnationalite_trouve->delete();
                }
                $statut_suppression=true;
                $message_suppression_fichier="Certificat de nationalité supprimé avec succès";
            }
        }else if($request->nomfichier=="carte_cmu"){
            $cartecmu_trouve=Cartecmu::where('mode',1)->where('code',$request->codefichier)->first();
            if (is_object($cartecmu_trouve)) {
                if (Storage::disk('private')->exists($cartecmu_trouve->path)) {
                    Storage::disk('private')->delete($cartecmu_trouve->path);
                    $cartecmu_trouve->delete();
                }
                $statut_suppression=true;
                $message_suppression_fichier="Carte CMU ou Récépissé d'enrôlement ou attestation de droit délivré par le CNAM supprimé avec succès";
            }
        }else if($request->nomfichier=="acteindividualite"){
            $acteindividualite_trouve=Acteindividualite::where('mode',1)->where('code',$request->codefichier)->first();
            if (is_object($acteindividualite_trouve)) {
                if (Storage::disk('private')->exists($acteindividualite_trouve->path)) {
                    Storage::disk('private')->delete($acteindividualite_trouve->path);
                    $acteindividualite_trouve->delete();
                }
                $statut_suppression=true;
                $message_suppression_fichier="Acte d'individualité supprimé avec succès";
            }
        }else if($request->nomfichier=="casier_judiciaire"){
            $casierjudiciaire_trouve=Casierjudiciaire::where('mode',1)->where('code',$request->codefichier)->first();
            if (is_object($casierjudiciaire_trouve)) {
                if (Storage::disk('private')->exists($casierjudiciaire_trouve->path)) {
                    Storage::disk('private')->delete($casierjudiciaire_trouve->path);
                    $casierjudiciaire_trouve->delete();
                }
                $statut_suppression=true;
                $message_suppression_fichier="Casier judiciaire supprimé avec succès";
            }
        }else if($request->nomfichier=="certificatdenonbegaiement"){
            $certificatdenonbegaiement_trouve=Certificatdenonbegaiement::where('mode',1)->where('code',$request->codefichier)->first();
            if (is_object($certificatdenonbegaiement_trouve)) {
                if (Storage::disk('private')->exists($certificatdenonbegaiement_trouve->path)) {
                    Storage::disk('private')->delete($certificatdenonbegaiement_trouve->path);
                    $certificatdenonbegaiement_trouve->delete();
                }
                $statut_suppression=true;
                $message_suppression_fichier="Certificat de non begaiement supprimé avec succès";
            }
        }else if($request->nomfichier=="curriculumvitae"){
            $curriculumvitae_trouve=Curriculumvitae::where('mode',1)->where('code',$request->codefichier)->first();
            if (is_object($curriculumvitae_trouve)) {
                if (Storage::disk('private')->exists($curriculumvitae_trouve->path)) {
                    Storage::disk('private')->delete($curriculumvitae_trouve->path);
                    $curriculumvitae_trouve->delete();
                }
                $statut_suppression=true;
                $message_suppression_fichier="Curriculum vitae supprimé avec succès";
            }
        }else if($request->nomfichier=="photocopielegalisebac"){
           
            $photocopielegalisebac_trouve=Photocopielegalisebac::where('mode',1)->where('code',$request->codefichier)->first();
            
            if (is_object($photocopielegalisebac_trouve)) {
                if (Storage::disk('private')->exists($photocopielegalisebac_trouve->path)) {
                    Storage::disk('private')->delete($photocopielegalisebac_trouve->path);
                    $photocopielegalisebac_trouve->delete();
                }
                $statut_suppression=true;
                $message_suppression_fichier="Photocopie légalisée  du BAC supprimé avec succès";
            }
        }else if($request->nomfichier=="photocopielegalisediplome_post_bac"){
          
            $photocopielegalisediplome_post_bac_trouve=Photocopielegalisediplome_post_bac::where('mode',1)->where('code',$request->codefichier)->first();
            
            if (is_object($photocopielegalisediplome_post_bac_trouve)) {
                if (Storage::disk('private')->exists($photocopielegalisediplome_post_bac_trouve->path)) {
                    Storage::disk('private')->delete($photocopielegalisediplome_post_bac_trouve->path);
                    $photocopielegalisediplome_post_bac_trouve->delete();
                }
                $statut_suppression=true;
                $message_suppression_fichier="Photocopie légalisée des diplômes obtenus après BAC ou diplôme équivalent supprimé avec succès";
            }
        }else if($request->nomfichier=="attestationequivalence_diplome_obtenu_etranger"){
           
            $attestationequivalence_diplome_obtenu_etranger_trouve=Attestationequivalence_diplome_obtenu_etranger::where('mode',1)->where('code',$request->codefichier)->first();
            
            if (is_object($attestationequivalence_diplome_obtenu_etranger_trouve)) {
                if (Storage::disk('private')->exists($attestationequivalence_diplome_obtenu_etranger_trouve->path)) {
                    Storage::disk('private')->delete($attestationequivalence_diplome_obtenu_etranger_trouve->path);
                    $attestationequivalence_diplome_obtenu_etranger_trouve->delete();
                }
                $statut_suppression=true;
                $message_suppression_fichier="Attestation d'equivalence pour tout diplôme obtenu à l'étranger supprimé avec succès";
            }
        }else if($request->nomfichier=="attestation_homogation_diplome_obtenu_etablissementprive"){
           
            $attestation_homogation_diplome_obtenu_etablissementprive_trouve=Attestation_homogation_diplome_obtenu_etablissementprive::where('mode',1)->where('code',$request->codefichier)->first();
            
            if (is_object($attestation_homogation_diplome_obtenu_etablissementprive_trouve)) {
                if (Storage::disk('private')->exists($attestation_homogation_diplome_obtenu_etablissementprive_trouve->path)) {
                    Storage::disk('private')->delete($attestation_homogation_diplome_obtenu_etablissementprive_trouve->path);
                    $attestation_homogation_diplome_obtenu_etablissementprive_trouve->delete();
                }
                $statut_suppression=true;
                $message_suppression_fichier="Attestation d'homogation du diplome supprimée avec succès";
            }
        }else if($request->nomfichier=="photocopie_cni"){
           
            $photocopie_cni_trouve=Photocopie_cni::where('mode',1)->where('code',$request->codefichier)->first();
            
            if (is_object($photocopie_cni_trouve)) {
                if (Storage::disk('private')->exists($photocopie_cni_trouve->path)) {
                    Storage::disk('private')->delete($photocopie_cni_trouve->path);
                    $photocopie_cni_trouve->delete();
                }
                $statut_suppression=true;
                $message_suppression_fichier="Photocopie de la CNI supprimée avec succès";
            }
        }else if($request->nomfichier=="extrait_acte_maraiage"){
           
            $extrait_acte_mariage_trouve=Extrait_acte_mariage::where('mode',1)->where('code',$request->codefichier)->first();
            
            if (is_object($extrait_acte_mariage_trouve)) {
                if (Storage::disk('private')->exists($extrait_acte_mariage_trouve->path)) {
                    Storage::disk('private')->delete($extrait_acte_mariage_trouve->path);
                    $extrait_acte_mariage_trouve->delete();
                }
                $statut_suppression=true;
                $message_suppression_fichier="Extrait d'acte de mariage supprimée avec succès";
            }

        }else if($request->nomfichier=="exemplairethese"){
           
            $exemplairethese_trouve=Exemplaire_these::where('mode',1)->where('code',$request->codefichier)->first();
            
            if (is_object($exemplairethese_trouve)) {
                if (Storage::disk('private')->exists($exemplairethese_trouve->path)) {
                    Storage::disk('private')->delete($exemplairethese_trouve->path);
                    $exemplairethese_trouve->delete();
                }
                $statut_suppression=true;
                $message_suppression_fichier="Exemplaire de la thèse ou du mémoire supprimé avec succès";
            }

        }else if($request->nomfichier=="resume_en_francais"){
           
            $resume_en_francais_trouve=Resume_en_francais::where('mode',1)->where('code',$request->codefichier)->first();
            
            if (is_object($resume_en_francais_trouve)) {
                if (Storage::disk('private')->exists($resume_en_francais_trouve->path)) {
                    Storage::disk('private')->delete($resume_en_francais_trouve->path);
                    $resume_en_francais_trouve->delete();
                }
                $statut_suppression=true;
                $message_suppression_fichier="Résumé en français (Exemplaire de la thèse ou du mémoire) supprimé avec succès";
            }

        }else if($request->nomfichier=="copie_chaque_publication_scientifique"){
           
            $copie_chaque_publication_scientifique_trouve=Copie_chaque_publication_scientifique::where('mode',1)->where('code',$request->codefichier)->first();
            
            if (is_object($copie_chaque_publication_scientifique_trouve)) {
                if (Storage::disk('private')->exists($copie_chaque_publication_scientifique_trouve->path)) {
                    Storage::disk('private')->delete($copie_chaque_publication_scientifique_trouve->path);
                    $copie_chaque_publication_scientifique_trouve->delete();
                }
                $statut_suppression=true;
                $message_suppression_fichier="Copie de chaque publication scientifique supprimée avec succès";
            }

        }else if($request->nomfichier=="titre_travaux"){
           
            $titre_travaux_trouve=Titre_travaux::where('mode',1)->where('code',$request->codefichier)->first();
            
            if (is_object($titre_travaux_trouve)) {
                if (Storage::disk('private')->exists($titre_travaux_trouve->path)) {
                    Storage::disk('private')->delete($titre_travaux_trouve->path);
                    $titre_travaux_trouve->delete();
                }
                $statut_suppression=true;
                $message_suppression_fichier="Titres et travaux supprimés avec succès";
            }

        }

        if ($message_suppression_fichier) {
           redirect()->route('espace.candidat.changerdocuments')->with('enregistrement_effectue_avec_succee',$message_suppression_fichier);
        }
        redirect()->route('espace.candidat.changerdocuments');
    }

    public function voirmesinformationsdocuments(Request $request){
        $user=Auth::user();
        $sessionrecrutement=Sessionrecrutement::where('mode',1)->orderBy('cree_le','ASC')->first();
        $concoursrecemmentlance=Concourslance::where('mode',1)->where('is_active',1)->orderBy('cree_le','DESC')->first();
       
        return Inertia::render('Recrutement/Espacecandidat/EspacecandidatMesinformationsetdocuments', [
            'currentPage'=>"MESINFORMATIONSDOCUMENTS",
            'utilisateurConnecte'=>$user?new UserResource($user):null,
            'informationsUser'=>$user?new UserResource($user):null,
            'sessionrecrutement'=>new SessionrecrutementResource($sessionrecrutement),
            'concourslance'=>$concoursrecemmentlance?new ConcourslanceResource($concoursrecemmentlance):null,
        ]);
    }

    public function imprimerFicheinscription(Request $request){
      
        $user=Auth::user();
        $postulation_recherche=Postulation::where('mode',1)->where('id',$request->idpostulation)->where('inscription_id',$user->inscription_id)->first();
        if(!is_object($postulation_recherche)){
            return Inertia::render('PageError');
        }
        $concoursrecemmentlance=Concourslance::where('mode',1)->where('is_active',1)->orderBy('cree_le','DESC')->first();

        //Image MESRS-DRH
        $path_mesrs_drh = storage_path('app/public/images/logo_mesrs_drh.png');
        $type_mesrs_drh = pathinfo($path_mesrs_drh, PATHINFO_EXTENSION);
        $data_mesrs_drh = file_get_contents($path_mesrs_drh);
        $base64_mesrs_drh = 'data:image/' . $type_mesrs_drh . ';base64,' . base64_encode($data_mesrs_drh);

        //Image ARMOIRIES REPUBLIAUE
        $path_amoiries_republique = storage_path('app/public/images/logo_armoiries_republique.png');
        $type_armoiries_republique = pathinfo($path_amoiries_republique, PATHINFO_EXTENSION);
        $data_armoiries_republique = file_get_contents($path_amoiries_republique);
        $base64_armoiries_republique = 'data:image/' . $type_armoiries_republique . ';base64,' . base64_encode($data_armoiries_republique);

        //Image utilisateur
        $path_utilisateur = storage_path('app/public/'.$user->photocandidat->path);
        $type_utilisateur = pathinfo($path_utilisateur, PATHINFO_EXTENSION);
        $data_utilisateur = file_get_contents($path_utilisateur);
        $base64_utilisateur = 'data:image/' . $type_utilisateur . ';base64,' . base64_encode($data_utilisateur);

        $data_fiche_impression = [
                'utilisateur' => $user, //Utilisateur connecte
                'logomesrsdrh'   => $base64_mesrs_drh, // chemin de ton image
                'photoarmoiriesrepublique'   => $base64_armoiries_republique, // chemin de ton image
                'imageutilisateur'   => $base64_utilisateur, // chemin de l'image utilisateur
                'dateactuelle'=>now(),
                'postulation'=>$postulation_recherche, // Postulation de la fiche d'inscription
                'concourslance' => $concoursrecemmentlance //Concours recemment lance
            ];
            
        $pdf = PDF::loadView('fiche_inscription', $data_fiche_impression);
        return $pdf->download('fiche_inscription.pdf');
        //return view('fiche_inscription', $data_fiche_impression);

    }

    public function imprimerFichecandidature(Request $request){

        $user=Auth::user();
        $postulation_recherche=Postulation::where('mode',1)->where('id',$request->idpostulation)->where('inscription_id',$user->inscription_id)->first();
        if(!is_object($postulation_recherche)){
            return Inertia::render('PageError');
        }
        $concoursrecemmentlance=Concourslance::where('mode',1)->where('is_active',1)->orderBy('cree_le','DESC')->first();

        //Image MESRS-DRH
        $path_mesrs_drh = storage_path('app/public/images/logo_mesrs_drh.png');
        $type_mesrs_drh = pathinfo($path_mesrs_drh, PATHINFO_EXTENSION);
        $data_mesrs_drh = file_get_contents($path_mesrs_drh);
        $base64_mesrs_drh = 'data:image/' . $type_mesrs_drh . ';base64,' . base64_encode($data_mesrs_drh);

        //Image ARMOIRIES REPUBLIAUE
        $path_amoiries_republique = storage_path('app/public/images/logo_armoiries_republique.png');
        $type_armoiries_republique = pathinfo($path_amoiries_republique, PATHINFO_EXTENSION);
        $data_armoiries_republique = file_get_contents($path_amoiries_republique);
        $base64_armoiries_republique = 'data:image/' . $type_armoiries_republique . ';base64,' . base64_encode($data_armoiries_republique);

        //Image utilisateur
        $path_utilisateur = storage_path('app/public/'.$user->photocandidat->path);
        $type_utilisateur = pathinfo($path_utilisateur, PATHINFO_EXTENSION);
        $data_utilisateur = file_get_contents($path_utilisateur);
        $base64_utilisateur = 'data:image/' . $type_utilisateur . ';base64,' . base64_encode($data_utilisateur);

        $data_fiche_impression = [
                'utilisateur' => $user, //Utilisateur connecte
                'logomesrsdrh'   => $base64_mesrs_drh, // chemin de ton image
                'photoarmoiriesrepublique'   => $base64_armoiries_republique, // chemin de ton image
                'imageutilisateur'   => $base64_utilisateur, // chemin de l'image utilisateur
                'dateactuelle'=>now(),
                'postulation'=>$postulation_recherche , // Postulation de la fiche d'inscription
                'concourslance' => $concoursrecemmentlance //Concours recemment lance
            ];

        $pdf = PDF::loadView('fiche_candidature', $data_fiche_impression);
        return $pdf->download('fiche_candidature.pdf');
        return view('fiche_candidature', $data_fiche_impression);

    }

    public function imprimerRecepissededepot(Request $request){

        $user=Auth::user();
        $postulation_recherche=Postulation::where('mode',1)->where('id',$request->idpostulation)->where('inscription_id',$user->inscription_id)->first();
        if(!is_object($postulation_recherche)){
            return Inertia::render('PageError');
        }
        $concoursrecemmentlance=Concourslance::where('mode',1)->where('is_active',1)->orderBy('cree_le','DESC')->first();

        //Image MESRS-DRH
        $path_mesrs_drh = storage_path('app/public/images/logo_mesrs_drh.png');
        $type_mesrs_drh = pathinfo($path_mesrs_drh, PATHINFO_EXTENSION);
        $data_mesrs_drh = file_get_contents($path_mesrs_drh);
        $base64_mesrs_drh = 'data:image/' . $type_mesrs_drh . ';base64,' . base64_encode($data_mesrs_drh);

        //Image ARMOIRIES REPUBLIAUE
        $path_amoiries_republique = storage_path('app/public/images/logo_armoiries_republique.png');
        $type_armoiries_republique = pathinfo($path_amoiries_republique, PATHINFO_EXTENSION);
        $data_armoiries_republique = file_get_contents($path_amoiries_republique);
        $base64_armoiries_republique = 'data:image/' . $type_armoiries_republique . ';base64,' . base64_encode($data_armoiries_republique);

        //Image utilisateur
        $path_utilisateur = storage_path('app/public/'.$user->photocandidat->path);
        $type_utilisateur = pathinfo($path_utilisateur, PATHINFO_EXTENSION);
        $data_utilisateur = file_get_contents($path_utilisateur);
        $base64_utilisateur = 'data:image/' . $type_utilisateur . ';base64,' . base64_encode($data_utilisateur);

        $data_fiche_impression = [
                'utilisateur' => $user, //Utilisateur connecte
                'logomesrsdrh'   => $base64_mesrs_drh, // chemin de ton image
                'photoarmoiriesrepublique'   => $base64_armoiries_republique, // chemin de ton image
                'imageutilisateur'   => $base64_utilisateur, // chemin de l'image utilisateur
                'dateactuelle'=>now(),
                'postulation'=>$postulation_recherche , // Postulation de la fiche d'inscription
                'concourslance' => $concoursrecemmentlance //Concours recemment lance
            ];

        $pdf = PDF::loadView('fiche_recepisse_depot', $data_fiche_impression);
        return $pdf->download('fiche_recepisse_depot.pdf');
        return view('fiche_recepisse_depot', $data_fiche_impression);

    }

    public function imprimerConvocation(Request $request){
        
        $user=Auth::user();
        $postulation_recherche=Postulation::where('mode',1)->where('id',$request->idpostulation)->where('inscription_id',$user->inscription_id)->first();
        if(!is_object($postulation_recherche)){
            return Inertia::render('PageError');
        }
        $concoursrecemmentlance=Concourslance::where('mode',1)->where('is_active',1)->orderBy('cree_le','DESC')->first();

        //Image MESRS-DRH
        $path_mesrs_drh = storage_path('app/public/images/logo_mesrs_drh.png');
        $type_mesrs_drh = pathinfo($path_mesrs_drh, PATHINFO_EXTENSION);
        $data_mesrs_drh = file_get_contents($path_mesrs_drh);
        $base64_mesrs_drh = 'data:image/' . $type_mesrs_drh . ';base64,' . base64_encode($data_mesrs_drh);

        //Image ARMOIRIES REPUBLIAUE
        $path_amoiries_republique = storage_path('app/public/images/logo_armoiries_republique.png');
        $type_armoiries_republique = pathinfo($path_amoiries_republique, PATHINFO_EXTENSION);
        $data_armoiries_republique = file_get_contents($path_amoiries_republique);
        $base64_armoiries_republique = 'data:image/' . $type_armoiries_republique . ';base64,' . base64_encode($data_armoiries_republique);

        //Image utilisateur
        $path_utilisateur = storage_path('app/public/'.$user->photocandidat->path);
        $type_utilisateur = pathinfo($path_utilisateur, PATHINFO_EXTENSION);
        $data_utilisateur = file_get_contents($path_utilisateur);
        $base64_utilisateur = 'data:image/' . $type_utilisateur . ';base64,' . base64_encode($data_utilisateur);

        $data_fiche_impression = [
                'utilisateur' => $user, //Utilisateur connecte
                'logomesrsdrh'   => $base64_mesrs_drh, // chemin de ton image
                'photoarmoiriesrepublique'   => $base64_armoiries_republique, // chemin de ton image
                'imageutilisateur'   => $base64_utilisateur, // chemin de l'image utilisateur
                'dateactuelle'=>now(),
                'postulation'=>$postulation_recherche , // Postulation de la fiche d'inscription
                'concourslance' => $concoursrecemmentlance //Concours recemment lance
            ];

        $pdf = PDF::loadView('fiche_convocation', $data_fiche_impression);
        return $pdf->download('fiche_convocation.pdf');
        return view('fiche_convocation', $data_fiche_impression);
    }


    public function modifierinformations(Request $request){
        $user=Auth::user();
        $sessionrecrutement=Sessionrecrutement::where('mode',1)->orderBy('cree_le','ASC')->first();
        
        $naturepieceidentites=Naturepieceidentite::where('mode',1)->get();
        $situationmatrimoniales=Situationmatrimoniale::where('mode',1)->get();
        $typerecrutements=Typerecrutement::where('mode',1)->get();
        $emplois=Emploi::where('mode',1)->get();
        $grades=Grade::where('mode',1)->get();
        $handicaps=Handicap::where('mode',1)->get();
        $candidatsessionprecedentes=Candidatsessionprecedente::where('mode',1)->get();
        $typeconcours=Typeconcours::where('mode',1)->get();
        $domainereesaos=Domainereesao::where('mode',1)->get();
        $disciplines=Discipline::where('mode',1)->get();
        $specialites=Specialite::where('mode',1)->get();
        $typediplomes=Typediplome::where('mode',1)->get();

        $pays=Pays::where('mode',1)->orderBy('libelle', 'asc')->get();
        $nationalites=Nationalite::where('mode',1)->orderBy('libelle', 'asc')->get();
        $concoursrecemmentlance=Concourslance::where('mode',1)->where('is_active',1)->orderBy('cree_le','DESC')->first();

        return Inertia::render('Recrutement/Espacecandidat/EspacecandidatModifiermesinformations', [
            'currentPage'=>"MODIFIERMESINFORMATIONS",
            'utilisateurConnecte'=>new UserResource($user),
            'utilisateurData'=>new UserResource($user),
            'informationsUser'=>new UserResource($user),
            'sessionrecrutement'=>new SessionrecrutementResource($sessionrecrutement),
            'naturepieceidentites'=>$naturepieceidentites,
            'situationmatrimoniales'=>$situationmatrimoniales,
            'typerecrutements'=> $typerecrutements,
            'handicaps'=>$handicaps,
            'emplois'=> $emplois,
            'grades'=> $grades,
            'pays'=> $pays,
            'nationalites'=> $nationalites,
            'candidatsessionprecedentes'=>$candidatsessionprecedentes,
            'typediplomes'=> $typediplomes,
            'concourslance'=>$concoursrecemmentlance?new ConcourslanceResource($concoursrecemmentlance):null,
            'typeconcours'=>TypeconcoursResource::collection($typeconcours)->collection->toArray(),
            'resultat_modification_informations'=>$request->session()->get("resultat_modification_informations")
        ]);
    }

    public function modifiermesinformations(Request $request){
    
        $user=Auth::user();
        $request->validate([
            'id' => 'required|integer|exists:users,id',
            'nom'  => 'required|string|max:191',
            'prenoms'  => 'required|string|max:191',
            'email'  => 'required|string|max:191',
            'sexe'  => 'required|string|max:191',
            'paysresidence'  => 'required|string|max:191',
            'lieuresidence'  => 'required|string|max:191',
            'datenaissance'  => 'required|string|max:191',
            'lieunaissance'  => 'required|string|max:191',
            'nationalite'  => 'required|string|max:191',
            'naturepieceidentite'  => 'required|string|max:191',
            'numeropiece'  => 'required|string|max:191',
            'situationmatrimoniale'  => 'required|string|max:191',
            'typerecrutement'  => 'required|string|max:191',
        ]);
        $resultat_modification_informations="";
        DB::beginTransaction();
        try {
            
            User::where('id', $request->id)->update([
                'nom' => $request->nom,
                'prenoms' => $request->prenoms,
                'email'  => $request->email,
                'sexe'  => $request->sexe,
                'paysresidence_id'  => $request->paysresidence,
                'lieuresidence'  => $request->lieuresidence,
                'datenaissance'  => $request->datenaissance,
                'lieunaissance'  => $request->lieunaissance,
                'nationalite_id' => $request->nationalite,
                'naturepieceidentite_id' => $request->naturepieceidentite,
                'numeropiece'  => $request->numeropiece,
                'situationmatrimoniale_id'  => $request->situationmatrimoniale,
                'typerecrutement_id' => $request->typerecrutement,
                'emploi_id'  => $request->emploi,
                'grade_id'  => $request->grade,
                'matricule'  => $request->matricule,
                'ministereinstitutiondorigine' => $request->ministereinstitutiondorigine,
                'paysobtentiondiplome_id'=>$request->paysobtentiondiplome,
                'dateobtentiondiplome'=>$request->dateobtentiondiplome,
                'themesoutenance'=>$request->themesoutenance,
                'ecoledelivrediplome'=>$request->ecoledelivrediplome,
                'nombrepublication'=>$request->nombrepublication,
                'handicap_id'=>$request->handicap,
                'affirmationpostulation'=>$request->affirmationpostulationprecedente,
                'affirmationcandidaturevalidee'=>$request->affirmationcandidaturevalidee,
                'numeroinscriptionsessionprecedente'=>$request->numeroinscriptionsessionprecedente,
                'telephone'=>$request->telephone,
                'typediplome_id'=>$request->typediplome,
                'modifie_le'=>now(),
                'modifie_par'=>$user->nom." ".$user->prenoms,
            ]);
            
            DB::commit();
            redirect()->route('espace.candidat.modifierinformations')->with('resultat_modification_informations',"SUCCESS");
             
        } catch (\Exception $e) {
            DB::rollback();
             redirect()->route('espace.candidat.modifierinformations')->with('resultat_modification_informations',"ECHEC");
        }

    }

    public function postulerautreconcours(Request $request){
        
        $user=Auth::user();
        $sessionrecrutement=Sessionrecrutement::where('mode',1)->orderBy('cree_le','ASC')->first();
        $concoursrecemmentlance=Concourslance::where('mode',1)->where('is_active',1)->orderBy('cree_le','DESC')->first();
        $naturepieceidentites=Naturepieceidentite::where('mode',1)->get();
        $situationmatrimoniales=Situationmatrimoniale::where('mode',1)->get();
        $typerecrutements=Typerecrutement::where('mode',1)->get();
        $emplois=Emploi::where('mode',1)->get();
        $handicaps=Handicap::where('mode',1)->get();
        $candidatsessionprecedentes=Candidatsessionprecedente::where('mode',1)->get();
        $typeconcours=Typeconcours::where('mode',1)->get();
        $domainereesaos=Domainereesao::where('mode',1)->get();
        $disciplines=Discipline::where('mode',1)->get();
        $specialites=Specialite::where('mode',1)->get();
        $typediplomes=Typediplome::where('mode',1)->get();

        $pays=Pays::where('mode',1)->orderBy('libelle', 'asc')->get();
        $nationalites=Nationalite::where('mode',1)->orderBy('libelle', 'asc')->get();
        
        $periode_inscription_concours=false;
        if (now()->greaterThan($concoursrecemmentlance->date_debut_inscription) && $concoursrecemmentlance->date_fin_inscription->greaterThan(now()) ) {
            $periode_inscription_concours=true;
        }

        return Inertia::render('Recrutement/Espacecandidat/EspacecandidatPostulerautreconcours', [
            'currentPage'=>"POSTULERAUTRECONCOURS",
            'periode_inscription_concours'=>$periode_inscription_concours,
            'utilisateurConnecte'=>new UserResource($user),
            'utilisateurData'=>new UserResource($user),
            'informationsUser'=>new UserResource($user),
            'sessionrecrutement'=>new SessionrecrutementResource($sessionrecrutement),
            'naturepieceidentites'=>$naturepieceidentites,
            'situationmatrimoniales'=>$situationmatrimoniales,
            'typerecrutements'=> $typerecrutements,
            'handicaps'=>$handicaps,
            'emplois'=> $emplois,
            'pays'=> $pays,
            'nationalites'=> $nationalites,
            'candidatsessionprecedentes'=>$candidatsessionprecedentes,
            'typediplomes'=> $typediplomes,
            'concourslance'=>$concoursrecemmentlance?new ConcourslanceResource($concoursrecemmentlance):null,
            'typeconcours'=>TypeconcoursResource::collection($typeconcours)->collection->toArray(),
            'resultat_modification_informations'=>$request->session()->get("resultat_modification_informations")
        ]);
    }

    public function postulerconcours(Request $request){
        
        $user=Auth::user();
        $codegeneresansextension=$this->genererCodeNumerique(12);

        $postulation_cree=Postulation::create([
            'code'=>$codegeneresansextension,
            'ordre'=>2,
            'cree_par'=>$user->nom." ".$user->prenoms,
            'cree_le'=>now(),
            'modifie_par'=>$user->nom." ".$user->prenoms,
            'modifie_le'=>now(),
            'mode'=>1,
            'user_id'=>$user->id,
            'typeconcours_id'=>$request->typeconcours,
            'domainereesao_id'=>$request->domainereesao,
            'discipline_id'=>$request->discipline,
            'specialite_id'=>$request->specialite,
            'session_id'=>null,
            'inscription_id'=>$user->inscription?$user->inscription->id:"",
            'etatpaiement'=>0,
            'telephone_paiement'=>null,
            'codepaiement'=>null,
            'payspaiement_id'=>null,
            'moyenpaiement_id'=>null,
            'montantpaye'=>0
        ]);

        if ($postulation_cree) {
            Session::put("codeinscription",$codegeneresansextension);
            Session::put("emailinscription",$user->email);
        }

        return Inertia::render('Recrutement/PaiementConcourschargement', [
            'codeinscription' => Session::get("codeinscription"),
            'emailinscription' => Session::get("emailinscription"),
            'candidat'=>new UserResource($user),
            'currentpage'=>"chargementpaiementconcours",
            'codeaction'=>"nouvellepostulation"
        ]);

    }

    public function voirpaiementconcoursnouvellepostulation(Request $request){
        
        if($request->country && $request->phone){
            
            $candidat=Auth::user();

            if($request->country!=$candidat->paysresidence->code || $request->phone!=$candidat->telephone){
                return Inertia::render('PageError');
            }
            $paysuemoas=Paysuemoa::where('mode',1)->get();
            $moyenpaiements=Moyenpaiement::where('mode',1)->get();
            $informationpaiement=Informationpaiement::where('mode',1)->first();
           
            return Inertia::render('Recrutement/PaiementConcours', [
                'codeinscription' => Session::get("codeinscription"),
                'emailinscription' => Session::get("emailinscription"),
                'codeaction' => "nouvellepostulation",
                'candidat'=>new UserResource($candidat),
                'informationpaiement'=>$informationpaiement,
                'paysuemoas'=>PaysuemoaResource::collection($paysuemoas)->collection->toArray(),
                'currentpage'=>"chargementpaiementconcours",
                'moyenpaiements'=>$moyenpaiements
            ]);
        }else{
            return Inertia::render('PageError');
        }
    }

    
    public function payerconcoursnouvellepostulation(Request $request){

        $request->validate([
            'pays_paiement'  => 'required|string|max:255',
            'moyen_paiement'  => 'required|string|max:255',
            'telephone_paiement'  => 'required|string|max:255',
        ]);
        $codepostulation=null;
        if (Session::get('codeinscription')) {
            $codepostulation=Session::get('codeinscription');
        }else{
            return Inertia::render('PageError');
        }
  
        DB::beginTransaction();
        try {
           
            $postulationupdated=Postulation::where('code', $codepostulation)->where('mode',1)->first();
           
            $postulationdataupdated=false;
            if ($postulationupdated) {
                $postulationdataupdated=$postulationupdated->update([
                    'telephone_paiement' => $request->telephone_paiement,
                    'payspaiement_id' => $request->pays_paiement,
                    'moyenpaiement_id' => $request->moyen_paiement,
                    'montantpaye' => $request->montantpaye,
                    'etatpaiement' => 1,
                ]);
            }
            
            DB::commit();
       
            $coderesultat="";
            if($postulationupdated){
                $coderesultat="SUCCES";
            }else{
                $coderesultat="ECHEC";
            }
            
            Session::forget("emailinscription");
            Session::forget('codeinscription');
           
            Session::put("codepostulation",$codepostulation);      
            Session::put("inscriptionnouvellepostulation","inscriptioneffectuee");                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            
            Session::put("coderesultat",$coderesultat);
            return to_route('resultat.paiementconcours');
            
        } catch (\Exception $e) {
            DB::rollback();
            return redirect()->back();
        }

        $postulation=Postulation::create([
            'code'=>$this->genererCodeAleatoire(12),
            'ordre'=>1,
            'cree_par'=>$candidat->nom." ".$candidat->prenoms,
            'cree_le'=>now(),
            'modifie_par'=>$candidat->nom." ".$candidat->prenoms,
            'modifie_le'=>now(),
            'mode'=>1,
            'user_id'=>$candidat->id,
            'typeconcours_id'=> $candidat->typeconcours?$candidat->typeconcours->id:null,
            'domainereesao_id'=> $candidat->domainereesao?$candidat->domainereesao->id:null,
            'discipline_id'=> $candidat->discipline?$candidat->discipline->id:null,
            'specialite_id'=> $candidat->specialite?$candidat->specialite->id:null,
            'session_id'=> $candidat->session?$candidat->session->id:null,
            'inscription_id'=>$inscription->id,
        ]);

    }


    public function modifierpostulation(Request $request){
        $user=Auth::user();
        $sessionrecrutement=Sessionrecrutement::where('mode',1)->orderBy('cree_le','ASC')->first();
        
        $naturepieceidentites=Naturepieceidentite::where('mode',1)->get();
        $situationmatrimoniales=Situationmatrimoniale::where('mode',1)->get();
        $typerecrutements=Typerecrutement::where('mode',1)->get();
        $emplois=Emploi::where('mode',1)->get();
        $handicaps=Handicap::where('mode',1)->get();
        $candidatsessionprecedentes=Candidatsessionprecedente::where('mode',1)->get();
        $typeconcours=Typeconcours::where('mode',1)->get();
        $domainereesaos=Domainereesao::where('mode',1)->get();
        $disciplines=Discipline::where('mode',1)->get();
        $specialites=Specialite::where('mode',1)->get();
        $typediplomes=Typediplome::where('mode',1)->get();
        $concoursrecemmentlance=Concourslance::where('mode',1)->where('is_active',1)->orderBy('cree_le','DESC')->first();

        $pays=Pays::where('mode',1)->orderBy('libelle', 'asc')->get();
        $nationalites=Nationalite::where('mode',1)->orderBy('libelle', 'asc')->get();

        return Inertia::render('Recrutement/Espacecandidat/EspacecandidatModifiermespostulations', [
            'currentPage'=>"MODIFIERMESPOSTULATIONS",
            'utilisateurConnecte'=>new UserResource($user),
            'utilisateurData'=>new UserResource($user),
            'informationsUser'=>new UserResource($user),
            'sessionrecrutement'=>new SessionrecrutementResource($sessionrecrutement),
            'naturepieceidentites'=>$naturepieceidentites,
            'situationmatrimoniales'=>$situationmatrimoniales,
            'typerecrutements'=> $typerecrutements,
            'handicaps'=>$handicaps,
            'emplois'=> $emplois,
            'pays'=> $pays,
            'nationalites'=> $nationalites,
            'candidatsessionprecedentes'=>$candidatsessionprecedentes,
            'typediplomes'=> $typediplomes,
            'concourslance'=>$concoursrecemmentlance?new ConcourslanceResource($concoursrecemmentlance):null,
            'typeconcours'=>TypeconcoursResource::collection($typeconcours)->collection->toArray(),
            'resultat_modification_informations'=>$request->session()->get("resultat_modification_informations")
        ]);
    }

    public function modifierunepostulation(Request $request){
        
        $postulationtrouve=null;
        if ($request->codepostulation) {
            $inscription_id=Auth::user()->inscription_id;
            $postulationtrouve=Postulation::where('mode',1)->where('code',$request->codepostulation)->where('inscription_id',$inscription_id)->first();
            if (!$postulationtrouve) {
                return Inertia::render('PageError');
            }

        }else{
            return Inertia::render('PageError');
        }

        $user=Auth::user();
        $sessionrecrutement=Sessionrecrutement::where('mode',1)->orderBy('cree_le','ASC')->first();
        
        $naturepieceidentites=Naturepieceidentite::where('mode',1)->get();
        $situationmatrimoniales=Situationmatrimoniale::where('mode',1)->get();
        $typerecrutements=Typerecrutement::where('mode',1)->get();
        $emplois=Emploi::where('mode',1)->get();
        $handicaps=Handicap::where('mode',1)->get();
        $candidatsessionprecedentes=Candidatsessionprecedente::where('mode',1)->get();
        $typeconcours=Typeconcours::where('mode',1)->get();
        $domainereesaos=Domainereesao::where('mode',1)->get();
        $disciplines=Discipline::where('mode',1)->get();
        $specialites=Specialite::where('mode',1)->get();
        $typediplomes=Typediplome::where('mode',1)->get();
        $concoursrecemmentlance=Concourslance::where('mode',1)->where('is_active',1)->orderBy('cree_le','DESC')->first();

        $pays=Pays::where('mode',1)->orderBy('libelle', 'asc')->get();
        $nationalites=Nationalite::where('mode',1)->orderBy('libelle', 'asc')->get();

        return Inertia::render('Recrutement/Espacecandidat/EspacecandidatModificationdunepostulation', [
            'currentPage'=>"MODIFIERMESPOSTULATIONS",
            'utilisateurConnecte'=>new UserResource($user),
            'utilisateurData'=>new UserResource($user),
            'informationsUser'=>new UserResource($user),
            'sessionrecrutement'=>new SessionrecrutementResource($sessionrecrutement),
            'naturepieceidentites'=>$naturepieceidentites,
            'situationmatrimoniales'=>$situationmatrimoniales,
            'typerecrutements'=> $typerecrutements,
            'handicaps'=>$handicaps,
            'emplois'=> $emplois,
            'pays'=> $pays,
            'nationalites'=> $nationalites,
            'candidatsessionprecedentes'=>$candidatsessionprecedentes,
            'typediplomes'=> $typediplomes,
            'concourslance'=>$concoursrecemmentlance?new ConcourslanceResource($concoursrecemmentlance):null,
            'postulationtrouvee'=>new PostulationResource($postulationtrouve),
            'typeconcours'=>TypeconcoursResource::collection($typeconcours)->collection->toArray(),
            'resultat_modification_postulation'=>$request->session()->get("resultat_modification_postulation")
        ]);
    }


    public function enregistrermodificationdunepostulation(Request $request){
       
        $request->validate([
            'idpostulation'  => 'required|string|max:191',
            'typeconcours'  => 'required|string|max:191',
            'domainereesao'  => 'required|string|max:191',
            'discipline'  => 'required|string|max:191',
            //'specialite'  => 'required|string|max:191',
        ]);
        $codepostulation=null;
        
        DB::beginTransaction();
        try {
           
            $postulationupdated=Postulation::where('id', $request->idpostulation)->first();
           
            $postulationdataupdated=false;
            if ($postulationupdated) {
                $postulationdataupdated=$postulationupdated->update([
                    'modifie_le'=>now(),
                    'domainereesao_id'=>$request->domainereesao,
                    'discipline_id'=>$request->discipline,
                    'specialite_id'=>$request->specialite,
                ]);
            }
            
            DB::commit();
       
            $coderesultat="";
            if($postulationupdated){
                $coderesultat="SUCCES";
            }else{
                $coderesultat="ECHEC";
            }
         
            return redirect()->back()->with('resultat_modification_postulation',$coderesultat);
            
        } catch (\Exception $e) {
            DB::rollback();
            return redirect()->back();
        }

    }

}
