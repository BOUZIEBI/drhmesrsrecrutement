<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class PostulationResource extends JsonResource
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
            'code'=>$this->code,
            'ordre'=>$this->ordre,
            'cree_par'=>$this->cree_par,
            'cree_le'=>$this->cree_le,
            'modifie_par'=>$this->modifie_par,
            'modifie_le'=>$this->modifie_le,
            'mode'=>$this->mode,
            'typeconcours'=>$this->typeconcours?new TypeconcoursResource($this->typeconcours):null,
            'domainereesao'=>$this->domainereesao,
            'discipline'=>$this->discipline,
            'specialite'=>$this->specialite,
            'sessionrecrutement'=>$this->sessionrecrutement,
            'telephone_paiement'=>$this->telephone_paiement,
            'codepaiement'=>$this->codepaiement,
            'messagerejet'=>$this->messagerejet,
            'payspaiement'=>$this->payspaiement,
            'moyenpaiement'=>$this->moyenpaiement,
            'montantpaye'=>$this->montantpaye,
            'etatpaiement'=>$this->etatpaiement,
            'utilisateur'=>$this->utilisateur,

            'statutcandidature'=>$this->statutcandidature,
            
            'datevalidationcontroleur'=>$this->datevalidationcontroleur,
            'datevalidationadministrateur'=>$this->datevalidationadministrateur,
            'datereinitialisationcontroleur'=>$this->datereinitialisationcontroleur,
            'datereinitialisationadministrateur'=>$this->datereinitialisationadministrateur,
            'daterejetcontroleur'=>$this->daterejetcontroleur,
            'daterejetadministrateur'=>$this->daterejetadministrateur,

            'validercontroleur'=>$this->validercontroleur,
            'valideradministrateur'=>$this->valideradministrateur,
            'reinitialisercontroleur'=>$this->reinitialisercontroleur,
            'reinitialiseradministrateur'=>$this->reinitialiseradministrateur,
            'rejetcontroleur'=>$this->rejetcontroleur,
            'rejetadministrateur'=>$this->rejetadministrateur,

        ];
    }
}
