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
        Schema::create('postulations', function (Blueprint $table) {
            $table->id();
            $table->string('code')->nullable();
            $table->integer('ordre')->nullable();
            $table->string('cree_par')->nullable();
            $table->timestamp('cree_le')->nullable();
            $table->string('modifie_par')->nullable();
            $table->timestamp('modifie_le')->nullable();
            $table->smallInteger('mode')->nullable();
            $table->integer('etatpaiement')->default(0); //0 : Initie // 1 : Succes // 2 : Echec
            $table->unsignedBigInteger('user_id')->nullable();
            $table->unsignedBigInteger('typeconcours_id')->nullable();
            $table->unsignedBigInteger('domainereesao_id')->nullable();
            $table->unsignedBigInteger('discipline_id')->nullable();
            $table->unsignedBigInteger('specialite_id')->nullable();
            $table->unsignedBigInteger('session_id')->nullable();
            $table->unsignedBigInteger('inscription_id')->nullable();

            $table->string('messagerejet')->nullable();
            $table->string('telephone_paiement')->nullable();
            $table->string('codepaiement')->nullable();
            $table->unsignedBigInteger('payspaiement_id')->nullable();
            $table->unsignedBigInteger('moyenpaiement_id')->nullable();
            $table->double('montantpaye')->default(0);

            $table->unsignedBigInteger('statutcandidature_id')->nullable();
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
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('postulations');
    }
};
