<?php

namespace App\Http\Services;

use Illuminate\Http\Request;
use App\Models\User;
use App\Models\Candidat;
//use Illuminate\Http\Resources\Json\JsonResource;
 
class Constants {
 
  public $_ROLE_CANDIDAT = 1;
  public $_ROLE_CONTROLEUR = 2;
  public $_ROLE_ADMINISTRATEUR = 3;
  public $_ROLE_SUPER_ADMINISTRATEUR = 4;
  public $_ROLE_DEVELOPPEUR = 5;

}
 
?>