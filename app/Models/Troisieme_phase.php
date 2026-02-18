<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Troisieme_phase extends Model
{
    
    use HasFactory;
    public $timestamps = false;

    protected $fillable = [
        'id','libelle','code','date_debut','date_fin','cree_par',
        'cree_le','modifie_par','modifie_le','mode',
    ];

    protected $casts = [
        'cree_le' => 'datetime',
        'modifie_le' => 'datetime',
        'date_fin'=> 'datetime',
        'cree_par'=> 'datetime',
    ];

}
