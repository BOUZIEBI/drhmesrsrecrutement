<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ConcourslanceResource extends JsonResource
{
    public static $wrap = false;

    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id'=>$this->id,
            'anneeconcours'=>$this->anneeconcours,
            'libelle'=>$this->libelle,
            'code'=>$this->code,
            'typesession'=>$this->typesession,
            
            'assistant_condition_candidature'=>$this->assistant_condition_candidature,
            'assistant_piece_fournir'=>$this->assistant_piece_fournir,
            
            'attache_recherche_condition_candidature'=>$this->attache_recherche_condition_candidature,
            'attache_recherche_piece_fournir'=>$this->attache_recherche_piece_fournir,

            'assistant_chef_clinique_condition_candidature'=>$this->assistant_chef_clinique_condition_candidature,
            'assistant_chef_clinique_piece_fournir'=>$this->assistant_chef_clinique_piece_fournir,

            'communique_periode_entretien'=>$this->communique_periode_entretien,
            'liste_ue_fondamentale_assistant'=>$this->liste_ue_fondamentale_assistant,
            'liste_ue_fondamentale_attaches_recherche'=>$this->liste_ue_fondamentale_attaches_recherche,
            'liste_ue_fondamentale_assistants_chef_clinique'=>$this->liste_ue_fondamentale_assistants_chef_clinique,
            'guide_notation_entretien1'=>$this->guide_notation_entretien1,
            'guide_notation_entretien2'=>$this->guide_notation_entretien2,
            'autre_document1'=>$this->autre_document1,
            'autre_document2'=>$this->autre_document2,
            'premiere_phase'=>$this->premiere_phase,
            'deuxieme_phase'=>$this->deuxieme_phase,
            'troisieme_phase'=>$this->troisieme_phase,
            'procedure_inscription'=>$this->procedure_inscription,
            'cree_par'=>$this->cree_par,
            'cree_le'=>$this->cree_le,
            'modifie_par'=>$this->modifie_par,
            'modifie_le'=>$this->modifie_le,
            'mode'=>$this->mode,
            'is_active'=>$this->is_active,
            'user_id'=>$this->utilisateur,
            'statut_assistants'=>$this->statut_assistants,
            'statut_assistant_chef_clinique'=>$this->statut_assistant_chef_clinique,
            'statut_attaches_recherche'=>$this->statut_attaches_recherche,
            'deuxieme_phase_date_debut'=>$this->deuxieme_phase_date_debut,
            'premiere_phase_date_fin'=>$this->premiere_phase_date_fin,
            'premiere_phase_date_debut'=>$this->premiere_phase_date_debut,
            'deuxieme_phase_date_fin'=>$this->deuxieme_phase_date_fin,
            'troisieme_phase_date_debut'=>$this->troisieme_phase_date_debut,
            'troisieme_phase_date_fin'=>$this->troisieme_phase_date_fin,
            'lieu_reception_dossier'=>$this->lieu_reception_dossier,
            'lieu_entretien'=>$this->lieu_entretien,
            'lieu_deliberation'=>$this->lieu_deliberation,
            'date_lancement_concours'=>$this->date_lancement_concours,
            'date_debut_inscription'=>$this->date_debut_inscription,
            'date_fin_inscription'=>$this->date_fin_inscription,
            'site_inscription'=>$this->site_inscription,

            'date_debut_reception_dossier'=>$this->date_debut_reception_dossier,
            'date_fin_reception_dossier'=>$this->date_fin_reception_dossier,
            'date_debut_entretien'=>$this->date_debut_entretien,
            'date_fin_entretien'=>$this->date_fin_entretien,
            'date_debut_deliberation'=>$this->date_debut_deliberation,
            'date_fin_deliberation'=>$this->date_fin_deliberation,

            'site_reception_dossier'=>$this->site_reception_dossier,
            'site_entretien'=>$this->site_entretien,
            'site_deliberation'=>$this->site_deliberation,

            'description'=>$this->description,
            'abreviation'=>$this->abreviation,
        ];
      
    }
}
