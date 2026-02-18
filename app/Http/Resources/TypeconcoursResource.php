<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class TypeconcoursResource extends JsonResource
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
            'libelle'=>$this->libelle,
            'code'=>$this->code,
            'abreviation'=>$this->abreviation,
            'cree_par'=>$this->cree_par,
            'cree_le'=>$this->cree_le,
            'modifie_par'=>$this->modifie_par,
            'modifie_le'=>$this->modifie_le,
            'mode'=>$this->mode,
            'domainereesaos'=> DomainereesaoResource::collection($this->domainereeesaosActifs),
        ];
    }

}
