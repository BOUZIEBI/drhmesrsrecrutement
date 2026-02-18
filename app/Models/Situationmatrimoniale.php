<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Situationmatrimoniale extends Model
{
    
    use HasFactory;
    public $timestamps = false;

    protected $fillable = [
        'id','libelle','code','cree_par','cree_le','modifie_par','modifie_le','mode',
    ];

    protected $casts = [
        'cree_le' => 'datetime',
        'modifie_le' => 'datetime',
    ];

}
