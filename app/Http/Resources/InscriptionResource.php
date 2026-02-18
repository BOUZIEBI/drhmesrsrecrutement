<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class Inscriptionresource extends JsonResource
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
            'telephone_paiement'=>$this->telephone_paiement,
            'code'=>$this->code,
            'codecandidat'=>$this->codecandidat,
            'cree_par'=>$this->cree_par,
            'cree_le'=>$this->cree_le,
            'modifie_par'=>$this->modifie_par,
            'modifie_le'=>$this->limodifie_lebelle,
            'mode'=>$this->mode,
            'payspaiement'=>$this->payspaiement,
            'moyenpaiement'=>$this->moyenpaiement,
            'montantpaye'=>$this->montantpaye,
            'is_active'=>$this->is_active,
            'postulations'=> PostulationResource::collection($this->postulations),
        ];
    }
}
