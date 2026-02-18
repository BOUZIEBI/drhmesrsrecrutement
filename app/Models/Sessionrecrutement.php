<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Sessionrecrutement extends Model
{
    use HasFactory;
    public $timestamps = false;

    protected $fillable = [
        'id','libelle','code','datedebut','datefin','cree_par','cree_le','modifie_par','modifie_le','mode','typesession_id'
    ];

    protected $casts = [
        'cree_le' => 'datetime',
        'modifie_le' => 'datetime',
    ];

    public function typesession()
    {
        return $this->belongsTo(Typesession::class, 'typesession_id');
    }

}
