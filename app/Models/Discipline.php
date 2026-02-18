<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\SoftDeletes;

class Discipline extends Model
{
    
    use HasFactory;
    use SoftDeletes;
    public $timestamps = false;

    protected $fillable = [
        'id','libelle','code','cree_par','cree_le','modifie_par','modifie_le','mode','domainereesao_id','deleted_at',
    ];

    protected $casts = [
        'cree_le' => 'datetime',
        'modifie_le' => 'datetime',
    ];

    public function domainereesao()
    {
        return $this->belongsTo(Domainereesao::class, 'domainereesao_id');
    }

    public function specialites()
    {
        return $this->belongsToMany(Specialite::class, 'discipline_specialites', 'discipline_id','specialite_id');
    }

    public function specialitesactives()
    {
        return $this->specialites()->withAttributes(['mode' => 1]);
    }

}
