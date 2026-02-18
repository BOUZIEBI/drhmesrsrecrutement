<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Http\Requests\ProfileUpdateRequest;
use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Redirect;
use App\Http\Resources\UserResource;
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
use App\Models\Postulation;
use App\Models\Typeconcours;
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
use App\Models\Concourslance;
use Illuminate\Support\Facades\Session;
use App\Models\User;
use Inertia\Inertia;
use Inertia\Response;
use PDF;
use Image;
use DB;

class EspaceadministrationControleur extends Controller
{
    
    // Le constructeur de la classe
    public function __construct()
    {
        // Code à exécuter lors de l'instanciation de la classe
        Session::forget("codeinscription");
        Session::forget("emailinscription");
    }

    public function index_controleur(Request $request): Response
    {
       
        $user=Auth::user();
        $sessionrecrutement=Sessionrecrutement::where('mode',1)->orderBy('cree_le','ASC')->first();
       
        return Inertia::render('Recrutement/Espaceadministrateur/EspaceadministrateurAccueil', [
            'currentPage'=>"ACCUEIL",
            'utilisateurConnecte'=>new UserResource($user),
            'sessionrecrutement'=>new SessionrecrutementResource($sessionrecrutement)
        ]);
    }

    public function listecandidat(Request $request){
      
        $user=Auth::user();
        $sessionrecrutement=Sessionrecrutement::where('mode',1)->orderBy('cree_le','ASC')->first();
        $candidatsinscrits=User::where('mode',1)->where('role_id',1)->get();

        return Inertia::render('Recrutement/Espacecontroleur/EspacecontroleurValidationcandidat', [
            'currentPage'=>"CANDIDATS",
            'utilisateurConnecte'=>new UserResource($user),
            'sessionrecrutement'=>new SessionrecrutementResource($sessionrecrutement),
            'candidatsinscrits'=>UserResource::collection($candidatsinscrits)->collection->toArray(),
            'resultatactionmodificationcandidature'=>session("resultatactionmodificationcandidature")
        ]);

    }

    public function retrouverdosier(Request $request){
      
        $user=Auth::user();
        $sessionrecrutement=Sessionrecrutement::where('mode',1)->orderBy('cree_le','ASC')->first();
        $typeconcours=Typeconcours::where('mode',1)->get();

        return Inertia::render('Recrutement/Espacecontroleur/EspacecontroleurDossier', [
            'currentPage'=>"DOSSIERS",
            'utilisateurConnecte'=>new UserResource($user),
            'typeconcours'=>$typeconcours,
            'sessionrecrutement'=>new SessionrecrutementResource($sessionrecrutement),
            'enregistrement_effectue_avec_succee'=>$request->session()->get("enregistrement_effectue_avec_succee")
        ]);
    }

    public function voirdossiercandidat(Request $request){
      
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

    public function imprimerFicheinscriptionCandidat(Request $request){

        $user=User::where('is_active',1)->where('code',$request->codecandidat)->first();
        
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
                'dateactuelle'=>now()
            ];

        $pdf = PDF::loadView('fiche_inscription', $data_fiche_impression);
        return $pdf->download('fiche_inscription.pdf');
        return view('fiche_inscription', $data_fiche_impression);

    }

    /*
    public function envoiokcandidature(Request $request){
        
        $request->validate([
            'idCandidat' => 'required|integer|exists:users,id',
            'typeEnvoi'  => 'required|string|max:191',
        ]);
        $statutcandidature_id=null;
        $message="";
        DB::beginTransaction();
        try {
            if ($request->typeEnvoi=="valider") {
                $statutcandidature_id=1;
                $message="Validation effectuée avec succès.";
                User::where('id', $request->idCandidat)->update([
                    'datevalidationcontroleur' => now(),
                    'statutcandidature_id' => 2,
                    'modifie_le' => now(),
                    'validercontroleur_id'=>Auth::user()->id,
                ]);
            }else if ($request->typeEnvoi=="reinitialiser") {
                $message="Réinitialisation effectuée avec succès.";
                User::where('id', $request->idCandidat)->update([
                    'datereinitialisationcontroleur' => now(),
                    'statutcandidature_id' => 4,
                    'modifie_le' => now(),
                    'reinitialisercontroleur_id'=>Auth::user()->id,
                ]);
            }else if ($request->typeEnvoi=="rejeter") {
                $message="Rejet de candidature effectué avec succès.";
                User::where('id', $request->idCandidat)->update([
                    'daterejetcontroleur' => now(),
                    'statutcandidature_id' => 5,
                    'modifie_le' => now(),
                    'rejetcontroleur_id'=>Auth::user()->id,
                ]);
            }
            
            DB::commit();
            return redirect()->back()->with("resultatactionmodificationcandidature", $message );
          
        } catch (\Exception $e) {
            DB::rollback();
            return redirect()->back()->with("resultatactionmodificationcandidature", "echec");
        }

    }  
    */ 

    public function envoyerstatutpostulationcontroleur(Request $request){

        $request->validate([
            'idCandidat' => 'required|integer|exists:users,id',
            'typeEnvoi'  => 'required|string|max:191',
        ]);
        $statutcandidature_id=null;
        $message="";
        DB::beginTransaction();
        try {
            if ($request->typeEnvoi=="valider") {
                $statutcandidature_id=1;
            
                $postulation_modifie=Postulation::where('code', $request->codePostulation)->update([
                    'datevalidationcontroleur' => now(),
                    'statutcandidature_id' => 2,
                    'modifie_le' => now(),
                    'validercontroleur_id'=>Auth::user()->id,
                ]);
              
                if ($postulation_modifie) {
                    $message="Validation effectuée avec succès.";
                }
            }else if ($request->typeEnvoi=="reinitialiser") {
             
                $postulation_modifie=Postulation::where('code', $request->codePostulation)->update([
                    'datereinitialisationcontroleur' => now(),
                    'statutcandidature_id' => 4,
                    'modifie_le' => now(),
                    'reinitialisercontroleur_id'=>Auth::user()->id,
                ]);
                if ($postulation_modifie) {
                    $message="Réinitialisation effectuée avec succès.";
                }
            }else if ($request->typeEnvoi=="rejeter") {
               
                $postulation_modifie=Postulation::where('code', $request->codePostulation)->update([
                    'daterejetcontroleur' => now(),
                    'statutcandidature_id' => 6,
                    'messagerejet'=>$request->messagerejet,
                    'modifie_le' => now(),
                    'rejetcontroleur_id'=>Auth::user()->id,
                ]);
                if ($postulation_modifie) {
                    $message="Rejet effectué avec succès.";
                }
            }
           
            DB::commit();
            
            return Redirect::route("espace.controleur.candidats")->with("resultatactionmodificationcandidature", $message );

        } catch (\Exception $e) {
            DB::rollback();
          
            return Redirect::route("espace.controleur.candidats")->with("resultatactionmodificationcandidature", "echec" );

        }

    }

    public function imprimerFicheinscription(Request $request){
      
        $user=Auth::user();
        $postulation_recherche=Postulation::where('mode',1)->where('id',$request->idpostulation)->first();
        $candidat=User::where('mode',1)->where('is_active',1)->where('inscription_id',$postulation_recherche->inscription_id)->first();
        if (!$candidat->photocandidat) {
             return redirect()->back();
        }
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
        $postulation_recherche=Postulation::where('mode',1)->where('id',$request->idpostulation)->first();
        $candidat=User::where('mode',1)->where('is_active',1)->where('inscription_id',$postulation_recherche->inscription_id)->first();
        if (!$candidat->photocandidat) {
           return redirect()->back();
        }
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
        $path_utilisateur = storage_path('app/public/'.$candidat->photocandidat->path);
        $type_utilisateur = pathinfo($path_utilisateur, PATHINFO_EXTENSION);
        $data_utilisateur = file_get_contents($path_utilisateur);
        $base64_utilisateur = 'data:image/' . $type_utilisateur . ';base64,' . base64_encode($data_utilisateur);
       
        $data_fiche_impression = [
                'utilisateur' => $candidat, //Utilisateur concerne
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
        $postulation_recherche=Postulation::where('mode',1)->where('id',$request->idpostulation)->first();
        $candidat=User::where('mode',1)->where('is_active',1)->where('inscription_id',$postulation_recherche->inscription_id)->first();
        if (!$candidat->photocandidat) {
             return redirect()->back();
        }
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
        $path_utilisateur = storage_path('app/public/'.$candidat->photocandidat->path);
        $type_utilisateur = pathinfo($path_utilisateur, PATHINFO_EXTENSION);
        $data_utilisateur = file_get_contents($path_utilisateur);
        $base64_utilisateur = 'data:image/' . $type_utilisateur . ';base64,' . base64_encode($data_utilisateur);

        $data_fiche_impression = [
                'utilisateur' => $candidat, //Utilisateur connecte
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
        $postulation_recherche=Postulation::where('mode',1)->where('id',$request->idpostulation)->first();
        $candidat=User::where('mode',1)->where('is_active',1)->where('inscription_id',$postulation_recherche->inscription_id)->first();
        if (!$candidat->photocandidat->path) {
            return back();
        }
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
        $path_utilisateur = storage_path('app/public/'.$candidat->photocandidat->path);
        $type_utilisateur = pathinfo($path_utilisateur, PATHINFO_EXTENSION);
        $data_utilisateur = file_get_contents($path_utilisateur);
        $base64_utilisateur = 'data:image/' . $type_utilisateur . ';base64,' . base64_encode($data_utilisateur);

        $data_fiche_impression = [
                'utilisateur' => $candidat, //Utilisateur connecte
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



}
