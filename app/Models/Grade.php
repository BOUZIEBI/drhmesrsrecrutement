<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\SoftDeletes;

class Grade extends Model
{
    use HasFactory;
    use SoftDeletes;
    public $timestamps = false;

    protected $fillable = [
        'id','libelle','code','abreviation','cree_par','cree_le','modifie_par','modifie_le','mode','deleted_at',
    ];

    protected $casts = [
        'cree_le' => 'datetime',
        'modifie_le' => 'datetime',
    ];
}
