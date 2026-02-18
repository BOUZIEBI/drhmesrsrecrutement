<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class CandidatResource extends JsonResource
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
            'nom'=>$this->nom,
            'prenoms'=>$this->prenoms,
            'email'=>$this->email,
            'telephone'=>$this->telephone,
            'sexe'=>$this->sexe,
            'code'=>$this->code,
            'numerocandidat'=>$this->numerocandidat,
            'lieuresidence'=>$this->lieuresidence,
            'datenaissance'=>$this->datenaissance,
            'lieunaissance'=>$this->lieunaissance,
            'nationalite'=>$this->nationalite,
            'numeropiece'=>$this->numeropiece,
            'datenominationemploiactuel'=>$this->datenominationemploiactuel,
            'matricule'=>$this->matricule,
            'ministereinstitutiondorigine'=>$this->ministereinstitutiondorigine,
            'diplome'=>$this->typediplome,
            'dateobtentiondiplome'=>$this->dateobtentiondiplome,
            'themesoutenance'=>$this->themesoutenance,
            'ecoledelivrediplome'=>$this->ecoledelivrediplome,
            'nombrepublication'=>$this->nombrepublication,
            'handicap'=>$this->handicap,
            'affirmationpostulation'=>$this->affirmationpostulation,
            'affirmationcandidaturevalidee'=>$this->affirmationcandidaturevalidee,
            'affirmationhandicap'=>$this->affirmationhandicap,
            'numeroinscriptionsessionprecedente'=>$this->numeroinscriptionsessionprecedente,
            'codestatut'=>$this->codestatut,
            'statut'=>$this->statut,
            'role'=>$this->role,
            'paysresidence'=>$this->paysresidence,
            'naturepieceidentite'=>$this->naturepieceidentite,
            'situationmatrimoniale'=>$this->situationmatrimoniale,
            'typerecrutement'=>$this->typerecrutement,
            'emploi'=>$this->emploi,
            'grade'=>$this->grade,
            'paysobtentiondiplome'=>$this->paysobtentiondiplome,
            'typeconcours'=>$this->typeconcours,
            'domainereesao'=>$this->domainereesao,
            'discipline'=>$this->discipline,
            'mode'=>$this->mode,
            'specialite'=>$this->specialite,
            'etapeinscription'=>$this->etapeinscription,
            'code_activation'=>$this->code_activation,
            'expires_at'=>$this->expires_at,
            'cree_le'=>$this->cree_le,
            'modifie_le'=>$this->modifie_le,
            'cree_par'=>$this->cree_par,
            'modifie_par'=>$this->modifie_par,
        ];
    }
}
