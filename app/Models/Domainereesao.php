<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\SoftDeletes;

class Domainereesao extends Model
{
    use HasFactory;
    use SoftDeletes;
    public $timestamps = false;

    protected $fillable = [
        'id','libelle','code','cree_par','cree_le','modifie_par','modifie_le','mode','typeconcours_id','deleted_at',
    ];

    protected $casts = [
        'cree_le' => 'datetime',
        'modifie_le' => 'datetime',
    ];

    public function concours()
    {
        return $this->belongsTo(Typeconcours::class, 'typeconcours_id');
    }

    public function disciplines()
    {
        return $this->hasMany(Discipline::class, 'domainereesao_id');
    }

    public function disciplinesactives()
    {
        return $this->disciplines()->withAttributes(['mode' => 1]);
    }

}
