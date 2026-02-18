<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Code_activation extends Model
{

    use HasFactory;
    public $timestamps = false;

    protected $fillable = [
        'id','libelle','code','modifie_le','cree_le','date_expiration','cree_par','modifie_par','mode',
    ];

    protected $casts = [
        'cree_le' => 'datetime',
        'modifie_le' => 'datetime',
        'date_expiration' => 'datetime',
    ];

}
