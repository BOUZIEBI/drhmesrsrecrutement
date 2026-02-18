<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Paysuemoa_moyenpaiement extends Model
{
    use HasFactory;
    public $timestamps = false;

    protected $fillable = [
        'id','paysuemoa_id','modepaiement_id',
    ];

    protected $casts = [
        'cree_le' => 'datetime',
        'modifie_le' => 'datetime',
    ];
}
