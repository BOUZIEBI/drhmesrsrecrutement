<?php

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\AccueilController;
use App\Http\Controllers\MesdossierControleur;
use App\Http\Controllers\EspaceadministrationControleur;
use App\Http\Controllers\EspaceadministrateurController;
use App\Http\Controllers\EspaceSuperadministrateurController;
use App\Http\Controllers\DossierController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;


Route::middleware(['auth', 'verified', 'espacecandidat'])->group(function () {
    Route::get('/recrutementsuperieur/espace-candidat/accueil', [ProfileController::class, 'index'])->name('espace.candidat.index');
    Route::get('/recrutementsuperieur/espace-candidat/charger-mes-documents', [MesdossierControleur::class, 'chargerdocuments'])->name('espace.candidat.changerdocuments');

    Route::get('/recrutementsuperieur/espace-candidat/charger-document', [MesdossierControleur::class, 'choisirdocument'])->name('espace.candidat.choisirdocument');
    Route::get('/recrutementsuperieur/espace-candidat/profil', [ProfileController::class, 'voirprofil'])->name('espace.candidat.voirprofil');
    Route::get('/recrutementsuperieur/espace-candidat/profil/modifier-email', [ProfileController::class, 'modifieremail'])->name('espace.candidat.profil.modifieremail');
    Route::post('/recrutementsuperieur/espace-candidat/profil/code-verification-email', [ProfileController::class, 'envoyeremail'])->name('espace.candidat.profil.codeverificationemail');
    Route::post('/recrutementsuperieur/espace-candidat/profil/verifiercode', [ProfileController::class, 'verifiercode'])->name('espace.candidat.profil.verifiercode');

    Route::post('/recrutementsuperieur/espace-candidat/chargermesdocuments', [MesdossierControleur::class, 'store'])->name('espace.candidat.changerdocumentsstore');
    Route::get('/recrutementsuperieur/espace-candidat/modifier-mes-informations', [MesdossierControleur::class, 'modifierinformations'])->name('espace.candidat.modifierinformations');
    Route::get('/recrutementsuperieur/espace-candidat/postuler-autre-concours', [MesdossierControleur::class, 'postulerautreconcours'])->name('espace.candidat.postulerautreconcours');
    Route::get('/recrutementsuperieur/espace-candidat/modifier-mes-postulations', [MesdossierControleur::class, 'modifierpostulation'])->name('espace.candidat.modifierpostulation');
    Route::get('/recrutementsuperieur/espace-candidat/mesinformations-documents', [MesdossierControleur::class, 'voirmesinformationsdocuments'])->name('espace.candidat.modifiermesinformationsdocuments');
    Route::get('/apercu-fichier/{nomfichier}', [MesdossierControleur::class, 'voirapercu'])->name('voir.apercu.fichier');
    Route::get('/espacecandidat/supprimer-fichier/{nomfichier}/{codefichier}', [MesdossierControleur::class, 'supprimerfichier'])->name('espacecandidat.supprimer.fichier');
    
    Route::get('/espacecandidat/imprimerFicheinscription/{idpostulation}', [MesdossierControleur::class, 'imprimerFicheinscription'])->name('espacecandidat.imprimer.ficheinscription');
    Route::get('/espacecandidat/imprimerFichecandidature/{idpostulation}', [MesdossierControleur::class, 'imprimerFichecandidature'])->name('espacecandidat.imprimer.fichecandidature');
    Route::get('/espacecandidat/imprimerConvocation/{idpostulation}', [MesdossierControleur::class, 'imprimerConvocation'])->name('espacecandidat.imprimer.convocation');
    Route::get('/espacecandidat/imprimer_recepissededepot/{idpostulation}', [MesdossierControleur::class, 'imprimerRecepissededepot'])->name('espacecandidat.imprimer.recepisse.de.depot');

    Route::post('/espacecandidat/modifiermesinformations',[MesdossierControleur::class, 'modifiermesinformations'])->name('modifiermesinformations');
    Route::get('/recrutementsuperieur/espace-candidat/postuler-autre-concours',[MesdossierControleur::class, 'postulerautreconcours'])->name('espacecandidat.postulerautreconcours');

    Route::post('/espacecandidat/postuler.autre.concours', [MesdossierControleur::class, 'postulerconcours'])->name('postuler.autre.concours');

    Route::get('/paiement-concours-nouvellepostulation', [MesdossierControleur::class, 'voirpaiementconcoursnouvellepostulation'])->name('voirpaiement.concours.nouvellepostulation');

    Route::post('/payerconcours-nouvellepostulation', [MesdossierControleur::class, 'payerconcoursnouvellepostulation'])->name("payerconcours.nouvellepostulation");

    Route::get('/recrutementsuperieur/espace-candidat/modifier-postulation/{codepostulation}',[MesdossierControleur::class, 'modifierunepostulation'])->name('espacecandidat.modifier.unepostulation');

     Route::post('/enregistre.modification.dunepostulation', [MesdossierControleur::class, 'enregistrermodificationdunepostulation'])->name("enregistre.modification.dunepostulation");

});

Route::middleware(['auth', 'verified', 'espacecontroleur'])->group(function () {
    Route::get('/recrutementsuperieur/espace-controleur/accueil', [ProfileController::class, 'index_controleur'])->name('espace.controleur.index');
    Route::get('/recrutementsuperieur/espace-controleur/candidats', [EspaceadministrationControleur::class, 'listecandidat'])->name('espace.controleur.candidats');
    Route::get('/recrutementsuperieur/espace-controleur/dossiers', [EspaceadministrationControleur::class, 'retrouverdosier'])->name('espace.candidat.controleur.dossiers');

    Route::get('/recrutementsuperieur/document-candidat/{codecandidat}', [EspaceadministrationControleur::class, 'imprimerFicheinscriptionCandidat'])->name('imprimer.ficheinscription.candidat');
    Route::get('/recrutementsuperieur/dossier-candidat/{codecandidat}', [EspaceadministrationControleur::class, 'voirdossiercandidat'])->name('voir.dossier.candidat');
    Route::post('/recrutementsuperieur/envoyerstatutpostulationcontroleur', [EspaceadministrationControleur::class, 'envoyerstatutpostulationcontroleur'])->name('envoyer.statut.postulation.controleur'); 
    Route::get('/telechargerdossiercandidatcontroleur/{id_dossier}',[DossierController::class, 'telechargerdossiercandidat'])->name('telechargerdossiercandidatcontroleur');
    Route::get('/recrutementsuperieur/espace-controleur/profil', [ProfileController::class, 'voirprofil'])->name('espace.controleur.voirprofil');
    Route::get('/recrutementsuperieur/espace-controleur/profil/modifier-email', [ProfileController::class, 'modifieremail'])->name('espace.controleur.profil.modifieremail');
    Route::post('/recrutementsuperieur/espace-controleur/profil/code-verification-email', [ProfileController::class, 'envoyeremail'])->name('espace.controleur.profil.codeverificationemail');
    Route::post('/recrutementsuperieur/espace-controleur/profil/verifiercode', [ProfileController::class, 'verifiercode'])->name('espace.controleur.profil.verifiercode');

    Route::get('/espacecontroleur/imprimerFicheinscription/{idpostulation}', [EspaceadministrationControleur::class, 'imprimerFicheinscription'])->name('espacecontroleur.imprimer.ficheinscription');
    Route::get('/espacecontroleur/imprimerFichecandidature/{idpostulation}', [EspaceadministrationControleur::class, 'imprimerFichecandidature'])->name('espacecontroleur.imprimer.fichecandidature');
    Route::get('/espacecontroleur/imprimerConvocation/{idpostulation}', [EspaceadministrationControleur::class, 'imprimerConvocation'])->name('espacecontroleur.imprimer.convocation');
    Route::get('/espacecontroleur/imprimer_recepissededepot/{idpostulation}', [EspaceadministrationControleur::class, 'imprimerRecepissededepot'])->name('espacecontroleur.imprimer.recepisse.de.depot');

});

Route::middleware(['auth', 'verified', 'espaceadministrateur'])->group(function () {
    Route::get('/recrutementsuperieur/espace-administrateur/accueil', [EspaceadministrateurController::class, 'index_controleur'])->name('espace.administrateur.index');
    Route::get('/recrutementsuperieur/espace-administrateur/candidats', [EspaceadministrateurController::class, 'listecandidat'])->name('espace.administrateur.candidats');
    Route::get('/recrutementsuperieur/espace-administrateur/candidats/candidats-valides', [EspaceadministrateurController::class, 'listecandidatvalides'])->name('espace.administrateur.candidats.valides');

    Route::get('/recrutementsuperieur/espace-administrateur/dossiers', [EspaceadministrateurController::class, 'retrouverdosier'])->name('espace.candidat.administrateur.dossiers');
    Route::get('/recrutementsuperieur/espace-administrateur/statistiques', [EspaceadministrateurController::class, 'retrouverstatistiques'])->name('espace.candidat.administrateur.statistiques');
    Route::get('/recrutementsuperieur/espace-administrateur/verification', [EspaceadministrateurController::class, 'faireverification'])->name('espace.candidat.administrateur.faireverification');

    Route::get('/recrutementsuperieur/document-candidat/{codecandidat}', [EspaceadministrateurController::class, 'imprimerFicheinscriptionCandidat'])->name('imprimer.ficheinscription.candidat.administrateur');
    Route::get('/recrutementsuperieur/dossier-candidat/{codecandidat}', [EspaceadministrateurController::class, 'voirdossiercandidat'])->name('voir.dossier.candidat.administrateur');
    Route::get('/recrutementsuperieur/espace-administrateur/profil', [ProfileController::class, 'voirprofil'])->name('espace.administrateur.voirprofil');
    Route::get('/recrutementsuperieur/espace-administrateur/profil/modifier-email', [ProfileController::class, 'modifieremail'])->name('espace.administrateur.profil.modifieremail');
    Route::post('/recrutementsuperieur/espace-administrateur/profil/code-verification-email', [ProfileController::class, 'envoyeremail'])->name('espace.administrateur.profil.codeverificationemail');

    Route::post('/recrutementsuperieur/envoyerstatutpostulationadministrateur', [EspaceadministrateurController::class, 'envoyerstatutpostulationadministrateur'])->name('envoyer.statut.postulation.administrateur'); 
    Route::post('/recrutementsuperieur/espace-administrateur/profil/verifiercode', [ProfileController::class, 'verifiercode'])->name('espace.administrateur.profil.verifiercode');

    Route::get('/espaceadministrateur/imprimerFicheinscription/{idpostulation}', [EspaceadministrationControleur::class, 'imprimerFicheinscription'])->name('espacecontroleur.imprimer.ficheinscription');
    Route::get('/espaceadministrateur/imprimerFichecandidature/{idpostulation}', [EspaceadministrationControleur::class, 'imprimerFichecandidature'])->name('espacecontroleur.imprimer.fichecandidature');
    Route::get('/espaceadministrateur/imprimerConvocation/{idpostulation}', [EspaceadministrationControleur::class, 'imprimerConvocation'])->name('espacecontroleur.imprimer.convocation');
    Route::get('/espaceadministrateur/imprimer_recepissededepot/{idpostulation}', [EspaceadministrationControleur::class, 'imprimerRecepissededepot'])->name('espacecontroleur.imprimer.recepisse.de.depot');

});

Route::middleware(['auth', 'verified', 'espacesuperadministrateur'])->group(function () {
    
    Route::get('/recrutementsuperieur/espace-administrateur/utilisateurs', [EspaceSuperadministrateurController::class, 'listeutilisateur'])->name('espace.candidat.administrateur.gestionutilisateurs');
    Route::get('/recrutementsuperieur/espace-administrateur/ajouter-utilisateur', [EspaceSuperadministrateurController::class, 'ajouterutilisateur'])->name('espace.candidat.administrateur.ajouterutilisateur');
    Route::post('/recrutementsuperieur/espace-administrateur/enregistrer-utilisateur', [EspaceSuperadministrateurController::class, 'enregistrerutilisateur'])->name('espace.candidat.administrateur.enregistrerutilisateur');
    Route::get('/recrutementsuperieur/espace-administrateur/modifier-utilisateur/{code}', [EspaceSuperadministrateurController::class, 'modifierutilisateur'])->name('espace.candidat.administrateur.modifierutilisateur');
    Route::get('/recrutementsuperieur/espace-administrateur/voir-utilisateur/{code}', [EspaceSuperadministrateurController::class, 'voirutilisateur'])->name('espace.candidat.administrateur.voirutilisateur');
    Route::post('/recrutementsuperieur/espace-administrateur/supprimer-utilisateur', [EspaceSuperadministrateurController::class, 'supprimerutilisateur'])->name('espace.candidat.administrateur.supprimerutilisateur');

    Route::post('/recrutementsuperieur/espace-administrateur/enregistrermodificationutilisateur', [EspaceSuperadministrateurController::class, 'enregistrermodificationutilisateur'])->name('espace.candidat.administrateur.enregistrermodificationutilisateur');

    Route::get('/recrutementsuperieur/espace-administrateur/parametre', [EspaceSuperadministrateurController::class, 'parametrer'])->name('espace.candidat.administrateur.parametrer');
    Route::get('/recrutementsuperieur/espace-administrateur/concours', [EspaceSuperadministrateurController::class, 'gererconcours'])->name('espace.candidat.administrateur.gestionconcours');
    Route::get('/recrutementsuperieur/espace-administrateur/lancer-concours', [EspaceSuperadministrateurController::class, 'lancerconcours'])->name('espace.candidat.administrateur.lancerconcours');
    Route::get('/recrutementsuperieur/espace-administrateur/documentconcours/{url_fichier}', [EspaceSuperadministrateurController::class, 'voirapercudocumentconcours'])->name('espace.candidat.administrateur.voirapercudocumentconcours');
    
    Route::get('/recrutementsuperieur/espace-administrateur/lancer-concours/charger-document', [EspaceSuperadministrateurController::class, 'chargerdocumentconcours'])->name('espace.candidat.administrateur.chargerdocumentconcours');

    Route::get('/recrutementsuperieur/espace-administrateur/modifier-concours-lance/{code}', [EspaceSuperadministrateurController::class, 'modifierconcourslance'])->name('espace.candidat.administrateur.modifierconcourslance');
   
    Route::post('/recrutementsuperieur/enregistrerparametrage_specialite_domainereesao_discipline', [EspaceSuperadministrateurController::class, 'enregistrerparametrage_specialite_domainereesao_discipline'])->name('enregistrerparametrage_specialite_domainereesao_discipline'); 
    Route::post('/recrutementsuperieur/enregistrerlancementconcours', [EspaceSuperadministrateurController::class, 'enregistrerlancementconcours'])->name('enregistrerlancementconcours'); 

    Route::post('/recrutementsuperieur/enregistrermodificationconcourslance',[EspaceSuperadministrateurController::class, 'enregistrermodificationconcourslance'])->name('enregistrermodificationconcourslance');
    Route::post('/recrutementsuperieur/espace-administrateur/chargermesdocuments', [EspaceSuperadministrateurController::class, 'enregistrerdocument'])->name('espace.administrateur.changerdocumentsstore');

    Route::get('/recrutementsuperieur/espace-administrateur/supprimerdocumentconcours/{nom_fichier_supprime}/{code_fichier_supprime}', [EspaceSuperadministrateurController::class, 'supprimerdocumentconcours'])->name('espace.candidat.administrateur.supprimerdocumentconcours');
   
    Route::get('/espace-administrateur/parametres/liste-concours', [EspaceSuperadministrateurController::class, 'listerconcours'])->name('espace.administrateur.parametres.liste.concours');
    Route::get('/espace-administrateur/parametres/liste-domaines-reesao', [EspaceSuperadministrateurController::class, 'listerdomainereesao'])->name('espace.administrateur.parametres.liste.domaines.reesao');
    Route::get('/espace-administrateur/parametres/liste-discipline', [EspaceSuperadministrateurController::class, 'listerdiscipline'])->name('espace.administrateur.parametres.liste.discipline');
    Route::get('/espace-administrateur/parametres/liste-specialite', [EspaceSuperadministrateurController::class, 'listerspecialite'])->name('espace.administrateur.parametres.liste.specialite');
    
    Route::post('/espace.administrateur.enregistrerconcours',[EspaceSuperadministrateurController::class, 'enregistrerconcours'])->name('espace.administrateur.enregistrerconcours');
    Route::post('/espace.candidat.administrateur.supprimerconcours',[EspaceSuperadministrateurController::class, 'supprimerconcours'])->name('espace.candidat.administrateur.supprimerconcours');

    Route::post('/espace.administrateur.enregistrerdomainereesao',[EspaceSuperadministrateurController::class, 'enregistrerdomainereesao'])->name('espace.administrateur.enregistrerdomainereesao');
    Route::post('/espace.candidat.administrateur.supprimerdomainereesao',[EspaceSuperadministrateurController::class, 'supprimerdomainereesao'])->name('espace.candidat.administrateur.supprimerdomainereesao');

    Route::post('/espace.administrateur.enregistrerdiscipline',[EspaceSuperadministrateurController::class, 'enregistrerdiscipline'])->name('espace.administrateur.enregistrerdiscipline');
    Route::post('/espace.candidat.administrateur.supprimerdiscipline',[EspaceSuperadministrateurController::class, 'supprimerdiscipline'])->name('espace.candidat.administrateur.supprimerdiscipline');

    Route::post('/espace.administrateur.enregistrerspecialite',[EspaceSuperadministrateurController::class, 'enregistrerspecialite'])->name('espace.administrateur.enregistrerspecialite');
    Route::post('/espace.candidat.administrateur.supprimerspecialite',[EspaceSuperadministrateurController::class, 'supprimerspecialite'])->name('espace.candidat.administrateur.supprimerspecialite');

    Route::get('/telechargerdossiercandidat/{id_dossier}',[DossierController::class, 'telechargerdossiercandidat'])->name('telechargerdossiercandidat');

});

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

Route::get('/', [AccueilController::class, 'index'])->name("accueil");
Route::get('/recrutementsuperieur', [AccueilController::class, 'recruter'])->name("recrutement");
Route::get('/recrutementsuperieur/infos-importantes', [AccueilController::class, 'getInfosimportantes'])->name("recrutementsuperieur.infos.importantes");

Route::get('/recrutementsuperieur/inscription', [AccueilController::class, 'inscriptionrecrutement'])->name("recrutement.inscription");
Route::get('/recrutementsuperieur/documents-du-concours/{url_fichier}', [AccueilController::class, 'getdocumentconcours'])->name("recrutement.getdocumentconcours");

Route::post('/inscrirerecrutement', [AccueilController::class, 'inscrirerecrutement'])->name("inscrirerecrutement");

Route::middleware(['confirmationemail'])->group(function () {
    Route::get('/rerutement/informations-candidat', [AccueilController::class, 'confirmer'])->name("rerutement.informationscandidat");
});

Route::post('/codevalidationpaiement', [AccueilController::class, 'validercode'])->name("codevalidationpaiement");

Route::middleware(['codeconfirmationevalide'])->group(function () {
    Route::get('/charger_payment_concoursrecrutement', [AccueilController::class, 'chargerpaiementconcours'])->name("charger.paymentconcours.index");
    Route::get('/payment_concoursrecrutement', [AccueilController::class, 'voirpaiementconcours'])->name("voir.paymentconcours.index");
});

Route::post('/payerconcours', [AccueilController::class, 'payerconcours'])->name("payerconcours");
Route::get('/resultatpaiementconcours', [AccueilController::class, 'VoirResultatpaiementconcours'])->name("resultat.paiementconcours");

Route::get('/email', [AccueilController::class, 'voirpageemail'])->name("payercvoirpageemailoncours");

require __DIR__.'/auth.php';
