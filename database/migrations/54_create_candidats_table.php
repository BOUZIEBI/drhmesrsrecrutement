<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('candidats', function (Blueprint $table) {
            $table->id();
            $table->string('nom')->nullable();
            $table->string('prenoms')->nullable();
            $table->string('email')->nullable();
            $table->string('password');
            $table->rememberToken();
            $table->string('telephone')->nullable();
            $table->string('sexe')->nullable();
            $table->string('code')->nullable();
            $table->string('numerocandidat')->nullable();
            $table->string('lieuresidence')->nullable();
            $table->timestamp('datenaissance')->nullable();
            $table->string('lieunaissance')->nullable();
            $table->string('numeropiece')->nullable();
            $table->string('datenominationemploiactuel')->nullable();
            $table->string('matricule')->nullable();
            $table->string('ministereinstitutiondorigine')->nullable();
            $table->string('diplome')->nullable();
            $table->string('dateobtentiondiplome')->nullable();
            $table->string('themesoutenance')->nullable();
            $table->string('ecoledelivrediplome')->nullable();
            $table->integer('nombrepublication')->default(0);
            $table->string('affirmationpostulation')->nullable();
            $table->string('affirmationcandidaturevalidee')->nullable();
            $table->string('affirmationhandicap')->nullable();
            $table->string('numeroinscriptionsessionprecedente')->nullable();
            $table->string('codestatut')->nullable();
            $table->integer('statut')->default(0);
            $table->string('cree_par')->nullable();
            $table->timestamp('cree_le')->nullable();
            $table->string('modifie_par')->nullable();
            $table->timestamp('modifie_le')->nullable();
            $table->smallInteger('mode')->nullable();
            $table->string('etapeinscription')->nullable();
            $table->string('code_activation')->nullable();
            $table->dateTime('expires_at')->nullable();
            $table->unsignedBigInteger('role_id')->nullable();
            $table->unsignedBigInteger('paysresidence_id')->nullable();
            $table->unsignedBigInteger('naturepieceidentite_id')->nullable();
            $table->unsignedBigInteger('situationmatrimoniale_id')->nullable();
            $table->unsignedBigInteger('typerecrutement_id')->nullable();
            $table->unsignedBigInteger('emploi_id')->nullable();
            $table->unsignedBigInteger('grade_id')->nullable();
            $table->unsignedBigInteger('paysobtentiondiplome_id')->nullable();
            $table->unsignedBigInteger('nationalite_id')->nullable();
            $table->unsignedBigInteger('handicap_id')->nullable();
            $table->unsignedBigInteger('typeconcours_id')->nullable();
            $table->unsignedBigInteger('domainereesao_id')->nullable();
            $table->unsignedBigInteger('discipline_id')->nullable();
            $table->unsignedBigInteger('specialite_id')->nullable();
            $table->unsignedBigInteger('session_id')->nullable();
            $table->unsignedBigInteger('typediplome_id')->nullable();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('candidats');
    }
};
