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
        Schema::create('users', function (Blueprint $table) {
            $table->softDeletes();
            $table->id();
            $table->string('nom')->nullable();
            $table->string('prenoms')->nullable();
            $table->string('email')->unique();
            $table->string('password');
            $table->rememberToken();
            $table->string('telephone')->nullable();
            $table->string('sexe')->nullable();
            $table->string('code')->nullable();
            $table->string('lieuresidence')->nullable();
            $table->timestamp('datenaissance')->nullable();
            $table->string('lieunaissance')->nullable();
            $table->string('numeropiece')->nullable();
            $table->string('numerocandidat')->nullable();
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
            $table->string('numeroinscriptionsessionprecedente')->nullable();
            $table->string('codestatut')->nullable();
            $table->integer('statut')->default(0);
            $table->integer('is_active')->default(0);
            $table->integer('ordre')->default(0);
            $table->string('cree_par')->nullable();
            $table->timestamp('cree_le')->nullable();
            $table->string('modifie_par')->nullable();
            $table->timestamp('modifie_le')->nullable();
            $table->smallInteger('mode')->nullable();
            $table->string('messagerejet')->nullable();
            $table->unsignedBigInteger('role_id')->nullable();
            $table->unsignedBigInteger('paysresidence_id')->nullable();
            $table->unsignedBigInteger('naturepieceidentite_id')->nullable();
            $table->unsignedBigInteger('situationmatrimoniale_id')->nullable();
            $table->unsignedBigInteger('typerecrutement_id')->nullable();
            $table->unsignedBigInteger('grade_id')->nullable();
            $table->unsignedBigInteger('emploi_id')->nullable();
            $table->unsignedBigInteger('paysobtentiondiplome_id')->nullable();
            $table->unsignedBigInteger('typeconcours_id')->nullable();
            $table->unsignedBigInteger('domainereesao_id')->nullable();
            $table->unsignedBigInteger('discipline_id')->nullable();
            $table->unsignedBigInteger('specialite_id')->nullable();
            $table->unsignedBigInteger('session_id')->nullable();
            $table->unsignedBigInteger('inscription_id')->nullable();
            $table->unsignedBigInteger('candidat_id')->nullable();
            $table->unsignedBigInteger('nationalite_id')->nullable();
            $table->unsignedBigInteger('typediplome_id')->nullable();
            $table->unsignedBigInteger('statutcandidature_id')->nullable();
            $table->unsignedBigInteger('handicap_id')->nullable();
            $table->unsignedBigInteger('validercontroleur_id')->nullable();
            $table->unsignedBigInteger('valideradministrateur_id')->nullable();
            $table->unsignedBigInteger('reinitialisercontroleur_id')->nullable();
            $table->unsignedBigInteger('reinitialiseradministrateur_id')->nullable();
            $table->unsignedBigInteger('rejetcontroleur_id')->nullable();
            $table->unsignedBigInteger('rejetadministrateur_id')->nullable();
            $table->timestamp('datevalidationcontroleur')->nullable();
            $table->timestamp('datevalidationadministrateur')->nullable();
            $table->timestamp('datereinitialisationcontroleur')->nullable();
            $table->timestamp('datereinitialisationadministrateur')->nullable();
            $table->timestamp('daterejetcontroleur')->nullable();
            $table->timestamp('daterejetadministrateur')->nullable();
        });

        Schema::create('password_reset_tokens', function (Blueprint $table) {
            $table->string('email')->primary();
            $table->string('token');
            $table->timestamp('created_at')->nullable();
        });

        Schema::create('sessions', function (Blueprint $table) {
            $table->string('id')->primary();
            $table->foreignId('user_id')->nullable()->index();
            $table->string('ip_address', 45)->nullable();
            $table->text('user_agent')->nullable();
            $table->longText('payload');
            $table->integer('last_activity')->index();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {  
            $table->dropSoftDeletes();  
        }); 
        Schema::dropIfExists('users');
        Schema::dropIfExists('password_reset_tokens');
        Schema::dropIfExists('sessions');
    }
};
