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
use App\Http\Resources\TypeconcoursResource;
use App\Http\Resources\DomainereesaoResource;
use App\Http\Resources\DisciplineResource;
use App\Http\Resources\ConcourslanceResource;
use App\Http\Services\GenerationmatriculeService;
use App\Models\Sessionrecrutement;
use App\Models\Demandemanuscritecandidature;
use App\Models\Extraitactenaissance;
use App\Models\Certificatnationalite;
use App\Models\Typeconcours;
use App\Http\Services\Constants;
use Illuminate\Support\Facades\Storage;
use App\Models\Photocandidat;
use App\Models\Acteindividualite;
use App\Models\Casierjudiciaire;
use App\Models\Cartecmu;
use App\Models\Photocopielegalisebac;
use App\Models\Postulation;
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
use App\Models\Domainereesao;
use App\Models\Discipline;
use App\Models\Specialite;
use App\Models\Typediplome;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Session;
use App\Models\User;
use Inertia\Inertia;
use Inertia\Response;
use ZipArchive;
use PDF;
use Image;
use DB;

class DossierController extends Controller
{
    
    public function telechargerdossiercandidat(Request $request){

        $typeconcours=Typeconcours::find($request->id_dossier);
        $dossiercandidats="";
        if($typeconcours){
            if ($typeconcours->code=="ATS") {
                $dossiercandidats="DossierCandidatsAssistant";
            }else if($typeconcours->code=="ATR"){
                $dossiercandidats="DossierCandidatsAttacherecherche";
            }else if($typeconcours->code=="ACC"){
                $dossiercandidats="DossierCandidatsAssistantchefclinique";
            }
        }

        //Repertoire de stockage des dossiers de chaque candidat;
        $basePath = storage_path('app/private/tmp/'.$dossiercandidats);
        File::deleteDirectory($basePath);
        File::makeDirectory($basePath, 0755, true);

        //if (Storage::disk('private')->exists('tmp/'.$dossiercandidats.'.zip')) {
        //    Storage::disk('private')->delete('tmp/'.$dossiercandidats.'.zip');
        //}
        
        $postulations=Postulation::where('mode',1)->where('typeconcours_id',$request->id_dossier)->where('statutcandidature_id',3)->get();

        // Créer dossiers candidats + copier fichiers
        foreach ($postulations as $postulation) {
            $candidat=null;
            $candidatFolder="";
           
            if ($postulation->inscription_id) {
                
                $candidat=User::where('mode',1)->where('is_active',1)->where('inscription_id',$postulation->inscription_id)->first();
                if ($candidat && $candidat->numerocandidat ) {
                    
                    $candidatFolder = $basePath . "/" . $candidat->numerocandidat;
                    File::deleteDirectory($candidatFolder);
                    File::makeDirectory($candidatFolder, 0755, true);
                }
                
            }

            if (is_object($candidat) && $candidat->numerocandidat) {
                
                if($candidat->demandemanuscritecandidature){
                    $pathfichier=$candidat->demandemanuscritecandidature;
                    $source = storage_path("app/private/" . $pathfichier->path);
                    $dest = $candidatFolder . "/" . $pathfichier->url;

                    File::copy($source, $dest);
                }

                if (is_object($candidat) && $candidat->extraitactenaissance ) {
                    if($candidat->extraitactenaissance){
                        $pathfichier=$candidat->extraitactenaissance;
                        $source = storage_path("app/private/" . $pathfichier->path);
                        $dest = $candidatFolder . "/" . $pathfichier->url;

                        File::copy($source, $dest);
                    }
                }
               
            }   

        }

        // Zip grand dossier
        $zipPath = storage_path('app/private/tmp/'.$dossiercandidats.'.zip');
        $zip = new ZipArchive;
        $zip->open($zipPath, ZipArchive::CREATE | ZipArchive::OVERWRITE);

        $files = new \RecursiveIteratorIterator(
            new \RecursiveDirectoryIterator($basePath),
            \RecursiveIteratorIterator::LEAVES_ONLY
        );

        foreach ($files as $file) {
            if (!$file->isDir()) {
                $filePath = $file->getRealPath();
                $relativePath = substr($filePath, strlen($basePath) + 1);
                $zip->addFile($filePath, $relativePath);
            }
        }

        $zip->close();

        if (Storage::disk('private')->exists('tmp/'.$dossiercandidats.'.zip')) {
            return Storage::disk('private')->download('tmp/'.$dossiercandidats.'.zip');
        }
        
        return redirect()->route('espace.candidat.controleur.dossiers');
       
    }

}
