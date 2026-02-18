<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Concourslance extends Model
{
    
    use HasFactory;
    public $timestamps = false;

    protected $fillable = [
        'id','anneeconcours','libelle','code','typesession_id',
        'assistant_condition_candidature_id',
        'assistant_piece_fournir_id',
        'attache_recherche_condition_candidature_id',
        'attache_recherche_piece_fournir_id',
        'assistant_chef_clinique_condition_candidature_id',
        'assistant_chef_clinique_piece_fournir_id',
        'communique_periode_entretien_id',
        'liste_ue_fondamentale_assistant_id',
        'liste_ue_fondamentale_attaches_recherche_id','liste_ue_fondamentale_assistants_chef_clinique_id','guide_notation_entretien1_id',
        'guide_notation_entretien2_id','autre_document1_id','autre_document2_id','premiere_phase_id','deuxieme_phase_id',
        'troisieme_phase_id','procedure_inscription_id','cree_par','cree_le',
        'modifie_par','modifie_le','mode','is_active','user_id','statut_assistants','statut_assistant_chef_clinique','statut_attaches_recherche',
        'date_lancement_concours','date_debut_inscription','date_fin_inscription',
        'site_inscription','date_debut_reception_dossier','date_fin_reception_dossier','site_reception_dossier',
        'date_debut_entretien','date_fin_entretien','site_entretien','date_debut_deliberation',
        'date_fin_deliberation','site_deliberation','description','abreviation',
    ];

    protected $casts = [
        'cree_le' => 'datetime',
        'modifie_le' => 'datetime',
        'date_lancement_concours'=>'datetime',
        'date_debut_inscription'=>'datetime',
        'date_fin_inscription'=>'datetime',
        'date_debut_entretien' => 'datetime',
        'date_fin_entretien' => 'datetime',
        'date_debut_deliberation' => 'datetime',
        'date_fin_deliberation' => 'datetime',
        'date_debut_reception_dossier' => 'datetime',
        'date_fin_reception_dossier' => 'datetime',
    ];

    public function typesession()
    {
        return $this->belongsTo(Typesession::class, 'typesession_id');
    }

    public function assistant_piece_fournir()
    {
        return $this->belongsTo(Assistant_piece_fournir::class, 'assistant_piece_fournir_id');
    }

    public function assistant_condition_candidature()
    {
        return $this->belongsTo(Assistant_condition_candidature::class, 'assistant_condition_candidature_id');
    }

    public function attache_recherche_condition_candidature()
    {
        return $this->belongsTo(Attache_recherche_condition_candidature::class, 'attache_recherche_condition_candidature_id');
    }

    public function attache_recherche_piece_fournir()
    {
        return $this->belongsTo(Attache_recherche_piece_fournir::class, 'attache_recherche_piece_fournir_id');
    }

    public function assistant_chef_clinique_condition_candidature()
    {
        return $this->belongsTo(Assistant_chef_clinique_condition_candidature::class, 'assistant_chef_clinique_condition_candidature_id');
    }

    public function assistant_chef_clinique_piece_fournir()
    {
        return $this->belongsTo(Assistant_chef_clinique_piece_fournir::class, 'assistant_chef_clinique_piece_fournir_id');
    }

    public function communique_periode_entretien()
    {
        return $this->belongsTo(Communique_periode_entretien::class, 'communique_periode_entretien_id');
    }

    public function liste_ue_fondamentale_assistant()
    {
        return $this->belongsTo(Liste_ue_fondamentale_assistant::class, 'liste_ue_fondamentale_assistant_id');
    }

    public function liste_ue_fondamentale_assistants_chef_clinique()
    {
        return $this->belongsTo(Liste_ue_fondamentale_assistants_chef_clinique::class, 'liste_ue_fondamentale_assistants_chef_clinique_id');
    }

    public function liste_ue_fondamentale_attaches_recherche()
    {
        return $this->belongsTo(Liste_ue_fondamentale_attaches_recherche::class, 'liste_ue_fondamentale_attaches_recherche_id');
    }

    public function guide_notation_entretien1()
    {
        return $this->belongsTo(Guide_notation_entretien1::class, 'guide_notation_entretien1_id');
    }

    public function guide_notation_entretien2()
    {
        return $this->belongsTo(Guide_notation_entretien2::class, 'guide_notation_entretien2_id');
    }

    public function autre_document1()
    {
        return $this->belongsTo(Autre_document1::class, 'autre_document1_id');
    }

    public function autre_document2()
    {
        return $this->belongsTo(Autre_document2::class, 'autre_document2_id');
    }

    public function premiere_phase()
    {
        return $this->belongsTo(Premiere_phase::class, 'premiere_phase_id');
    }

    public function deuxieme_phase()
    {
        return $this->belongsTo(Deuxieme_phase::class, 'deuxieme_phase_id');
    }

    public function troisieme_phase()
    {
        return $this->belongsTo(Troisieme_phase::class, 'troisieme_phase_id');
    }

    public function procedure_inscription()
    {
        return $this->belongsTo(Procedure_inscription::class, 'procedure_inscription_id');
    }

    public function utilisateur()
    {
        return $this->belongsTo(User::class, 'user_id');
    }

}
