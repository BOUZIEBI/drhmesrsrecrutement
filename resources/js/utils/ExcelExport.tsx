import * as XLSX from 'xlsx';
import { Candidat } from '@/types/candidat';
import { Utilisateur } from '@/types/utilisateur';
import { Concours } from '@/types/concours';
import { Domainereesao } from '@/types/domainereesao';
import { Discipline } from '@/types/discipline';
import { Specialite } from '@/types/specialite';

export const exportToExcel = (candidats: Candidat[]) => {
  const worksheet = XLSX.utils.json_to_sheet(
    candidats.map(candidat => ({
        'N°':candidat.numero,
        'NOM ET PRENOMS': candidat.nom+" "+candidat.prenoms,
        'MATRICULE': candidat.matricule,
        'EMAIL': candidat.email,
        'TEL': candidat.telephone,
        'GENRE': candidat.genre,
        'HANDICAP': candidat.handicap,
        'LIEU RESIDENCE': candidat.lieu_naissance,
        'PAYS DE RESIDENCE': candidat.pays_residence,
        'LIEU NAISSANCE': candidat.lieu_naissance,
        'DATE NAISSANCE': candidat.date_naissance,
        'NATIONALITE': candidat.nationalite,
        'SITUATION MATRIMONIALE': candidat.situation_matrimoniale,
        'NOMBRE PUBLICATION': candidat.nombre_publication,
        'TYPE RECRUTEMENT': candidat.type_recrutement,
        'TYPE CONCOURS': candidat.type_concours,
        'EMPLOI': candidat.emploi,
        'GRADE': candidat.grade,
        'DATE NOMINATION EMPLOI': candidat.date_nomination_emploi,
        'MINISTERE OU INSTITUTION': candidat.ministere_institution,
        'DIPLOME': candidat.diplome,
        'DATE OBTENTION': candidat.date_obtention,
        'UNIVERSITE DELIVR. DIPLOME': candidat.universite_delivre_diplome,
        'PAYS OBTENTION': candidat.pays_obtention,
        'DOMAINE REESAO': candidat.domaine_reesao,
        'DISCIPLINE': candidat.discipline,
        'SPECIALITE': candidat.specialite,
    }))
  );

  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Candidats');

  XLSX.writeFile(workbook, 'candidats.xlsx');
};


export const exportToExcel_utilisateur = (utilisateurs: Utilisateur[]) => {
  const worksheet = XLSX.utils.json_to_sheet(
    utilisateurs.map(utilisateur => ({
      'N°':utilisateur.numero,
      'NOM ET PRENOMS': utilisateur.nom+" "+utilisateur.prenoms,
      'MATRICULE': utilisateur.matricule,
      'EMAIL': utilisateur.email,
      'TEL': utilisateur.telephone,
      'ROLE': utilisateur.role,
    }))
  );

  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Utilisateurs');

  XLSX.writeFile(workbook, 'utilisateurs.xlsx');
};


export const exportToExcel_concours = (concours: Concours[]) => {
  const worksheet = XLSX.utils.json_to_sheet(
    concours.map((item,index) => ({
      'N°':(index+1).toString(),
      'LIBELLE': item.libelle,
    }))
  );

  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Concours');

  XLSX.writeFile(workbook, 'concours.xlsx');
};

export const exportToExcel_domainereesao = (domainereesao: Domainereesao[]) => {
  const worksheet = XLSX.utils.json_to_sheet(
    domainereesao.map((item,index) => ({
      'N°':(index+1).toString(),
      'LIBELLE': item.libelle,
    }))
  );

  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Domainereesaos');

  XLSX.writeFile(workbook, 'domainereesaos.xlsx');
};

export const exportToExcel_discipline = (disciplines: Discipline[]) => {
  const worksheet = XLSX.utils.json_to_sheet(
    disciplines.map((item,index) => ({
      'N°':(index+1).toString(),
      'LIBELLE': item.libelle,
    }))
  );

  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Disciplines');

  XLSX.writeFile(workbook, 'disciplines.xlsx');
};

export const exportToExcel_specialite = (specialites: Specialite[]) => {
  const worksheet = XLSX.utils.json_to_sheet(
    specialites.map((item,index) => ({
      'N°':(index+1).toString(),
      'LIBELLE': item.libelle,
    }))
  );

  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Specialites');

  XLSX.writeFile(workbook, 'specialites.xlsx');
};