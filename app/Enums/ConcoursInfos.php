<?php

namespace App\Enums;

enum ConcoursInfos :string 
{
    case ABREVIATION = 'RES';
    case DESCRIPTION = "DESCRIPTION";

    public function label(): string
    {
        return match($this) {
            self::ABREVIATION => "RES",
            self::DESCRIPTION => "RECRUTEMENT - MINISTERE DE L'ENSEIGNEMENT SUPERIEUR ET DE LA RECHERCHE SCIENTIFIQUE",
        };
    }

   

   
}

