<!DOCTYPE html>
<html lang="fr">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">

        <title>DrhmesrsRecrutement</title>

        <!-- Fonts -->
        <link rel="preconnect" href="https://fonts.bunny.net">
        <link href="https://fonts.bunny.net/css?family=figtree:400,600&display=swap" rel="stylesheet" />
        <script src="https://cdn.tailwindcss.com"></script>
    
        <style>
          
                .titre-email{
                    font-size:1.8rem;font-weight:700
                }
                .contenu-mail{
                    font-size:16px;margin-bottom:30px
                }
                .contenu-mail b{
                    color:#0080ff
                }
                .code-activation{
                    font-size:1.8rem;font-weight:700
                }
                .barres-espacement{
                    margin-top:40px;
                    margin-bottom:40px;
                    font-weight:200;
                    color:gray
                }
                .temps-expiration, .condition-securite{
                    color:gray;font-size:14px;
                    margin-bottom:10px
                }
        </style>
        <style>
            body { font-family: 'Inter', sans-serif; }
            .bande-couleur-green{
                background-color:green;
                height:30px;
                width:100%
            }
            .image-mesrs-drh-armoiries-republique{
                display:flex;
                flex-direction: row;
                align-items: center;
                justify-content: space-between;
                margin-top:30px;
            }
            .logo-mesrs-drh{
                margin-left:20px
            }
            .logo-armoiries-republique{
                margin-left:220px
            }
            .titre-moyen-h3{
                font-size:1.6rem;
                text:black;
                text-align:center;
            }
            .titre-moyen-bottom{
                margin-top:-24px
            }
            .fiche-inscription-h1{
                border:1px solid orange;
                color:orange;
                text-align:center;
                padding:5px 0px;
                font:bold
            }
            .informations-candidat{
                margin-top:40px;
                width:100%
            }
           
            .informations-candidat-block-1 {
              width:55%
            }
            .informations-candidat-block-2{
               position:absolute;
               top:330px;
               right:0px;
               width:45%;
            }
            .informations-candidat-block-1 span{
                font-size:14px!important;
                font-weight:bolder;
                margin-bottom:-10px!important
            }
            .informations-candidat-block-2 .image-utilisateur-section{
                text-align:right;
            }
            .information {
                font-size:14px!important;
                font-weight:normal;
                margin-bottom:-10px!important;
            }
            
            .information-block-1, .information-block-2, .information-block-3,.information-block-4{
                margin-bottom:1rem!important
            }
            .informations-details-user {
                margin-top:10px
            }
            .informations-details-user span{
                font-size:14px!important;
                font-weight:bolder;
                margin-bottom:-10px!important;
            }
            .informations-paiement{
                margin-top:30px;
                margin-left:40px;
                font-weight:normal;
                line-height:0px
            }
            .informations-paiement .informations-paiements-h1{
                font-size:14px!important;
                font-weight:bolder;
                color:green;
            }
            .postulation-h1{
                font-size:14px!important;
                font-weight:bolder;
                color:green;
            }
            .informations-paiement p span{
                color:orange;
                font-weight:medium;
            }
            .informations-paiement p {
                line-height:18px
            }
            .date-impression{
                margin-top:8rem;
            }
            .date-impression p{
                text-align:right;
                font-weight:medium;
            }
            .date-impression p span{
                font-weight:bolder;
                color:black
            }
        </style>
    </head>
    <body class="antialiased">
         @php
            use Carbon\Carbon;
            $today_date = Carbon::now()->format('d-m-Y H:i:s ');
        @endphp
        <div class="relative min-h-screen ">
           
            <div class=" ">
                
                <div class="mt-0">
                   
                    <div class="bg-white p-6">
                        <div class=" bande-couleur-green "></div>
                        <div class=" image-mesrs-drh-armoiries-republique  ">
                            <img class="logo-mesrs-drh" src="{{ $logomesrsdrh }}" style="width:230px; height: 80px;">
                            <img class="logo-armoiries-republique" src="{{ $photoarmoiriesrepublique }}" style="width:200px; height: 80px; ">
                        </div>
                        <div>
                            <h3 class=" titre-moyen-h3 " >RECRUTEMENT DRH-MESRS</h3>
                            <h3 class=" titre-moyen-h3 titre-moyen-bottom "> {{ $concourslance->typesession->code=="SC" ? "SESSION COMPLEMENTAIRE ": " SESSION " }} {{ $concourslance->anneeconcours }} </h3>
                        </div>
                        <h1 class="fiche-inscription-h1"> FICHE D'INSCRIPTION</h1>
                        <section class=" informations-candidat ">
                            <section class=" informations-candidat-block-1 " >
                                <section>
                                    <p> Numéro Candidat : <span>{{ $utilisateur->numerocandidat }}</span> </p>
                                    <p> Nom : <span>{{ $utilisateur->nom }}</span> </p>
                                    <p>  Prénom : <span>{{ $utilisateur->prenoms }}</span> </p>
                                </section>
                               
                                <section>
                                    <p> Date de Naissance : <span> {{date('d-m-Y',strtotime($utilisateur->datenaissance)) }} </span> </p>
                                    <p> Lieu de Naissance : <span> {{ $utilisateur->lieunaissance }} </span> </p>
                                    <p> Pays de Residence : <span> {{ $utilisateur->paysresidence?$utilisateur->paysresidence->libelle:"" }} </span> </p>
                                    <p> Ville de Residence :  <span> {{ $utilisateur->lieuresidence }} </span> </p>
                                </section>

                                <section>
                                   
                                    @if ( $utilisateur->typerecrutement->code=="GC" )
                                        <p class=" information  " > Type de Recrutement : <span> {{ $utilisateur->typerecrutement?$utilisateur->typerecrutement->libelle:"" }} </span> <p>
                                        <p class=" information  " > Matricule : <span> {{ $utilisateur->matricule }} </span> <p>
                                        <p class=" information  " > Grade : <span> {{ $utilisateur->grade?$utilisateur->grade->libelle:"" }} </span> <p>
                                    @else
                                        <p class=" information  " > Type de Recrutement : <span> {{ $utilisateur->typerecrutement?$utilisateur->typerecrutement->libelle:"" }} </span> <p>
                                    @endif
                                    
                                </section>

                                <section>
                                    <h3 class=" postulation-h1 " > POSTULATION </h3>
                                    <p class=" information  " > Type de Concours : <span> {{ $postulation->typeconcours?$postulation->typeconcours->libelle:"" }} </span> <p>
                                    <p class=" information  " > Domaine REESAO : <span> {{ $postulation->domainereesao?$postulation->domainereesao->libelle:"" }} </span> <p>
                                    <p class=" information  " > Discipline : <span> {{ $postulation->discipline?$postulation->discipline->libelle:"" }} </span> <p>
                                    <p class=" information information-block-3 " > Specialité : <span> {{ $postulation->specialite?$postulation->specialite->libelle:"" }} </span> <p>
                                </section>
                               
                            </section>
                            <section class=" informations-candidat-block-2 " >
                                <section class=" image-utilisateur-section ">
                                    <img class="image-utilisateur" src="{{ $imageutilisateur }}" style="width:150px; height: 150px; ">
                                </section>
                                <section class=" informations-details-user " >
                                    <p> Sexe : <span>{{ $utilisateur->sexe }} </span> </p>
                                    <p> Nature de la Pièce : <span>{{ $utilisateur->naturepieceidentite?$utilisateur->naturepieceidentite->libelle:"" }}</span> </p>
                                    <p> Numéro de la Piéce : <span>{{ $utilisateur->numeropiece }} </span> </p>
                                    <p> Téléphone :  <span>{{ $utilisateur->telephone }}</span> </p>
                                </section>
                                <section class=" informations-paiement " >
                                    <h3 class=" informations-paiements-h1 " >INFORMATIONS PAIEMENTS</h3>
                                    <p> MONTANT : <span>{{ $utilisateur->inscription?$utilisateur->inscription->montantpaye:"" }} </span> </p>
                                    <p> DATE DU PAIEMENT :  <span> {{date('d-m-Y',strtotime($utilisateur->inscription->cree_le)) }} </span> </p>
                                    <p> OPERATEUR : <span>{{ $utilisateur->inscription->moyenpaiement->libelle }} </span> </p>
                                    <p> CODE DE PAIEMENT :  <span>{{ $utilisateur->code }}</span> </p>
                                    
                                </section>
                                <section class="date-impression">
                                    <p> Imprimé le :  <span>{{ $today_date }}</span> </p>
                                </section>
                            </section>
                            
                        </section>

                    </div>
                   

                </div>

            </div>
        </div>
    </body>
</html>
