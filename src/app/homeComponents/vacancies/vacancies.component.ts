import { Component, OnInit } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { Vacancy } from 'src/app/homeInterfaces/Vacancy';
import { VacancyService } from 'src/app/homeServices/vacancy.service';


@Component({
  selector: 'app-vacancies',
  templateUrl: './vacancies.component.html',
  styleUrls: ['./vacancies.component.css']
})
export class VacanciesComponent implements OnInit {
  displayedColumns: string[] = ['clgId', 'initialsalary', 'finalSalary', 'deptName', 'postName', 'lastDate'];
  dataSource = new MatTableDataSource<Vacancy>();
  isLoading = true;
  errorMessage: string | null = null;

  constructor(private vacancyService: VacancyService, private router: Router) {}

  ngOnInit() {
    this.fetchVacancies();
  }

  fetchVacancies() {
    this.isLoading = true;
    this.vacancyService.getVacancies().subscribe({
      next: (data) => {
        this.dataSource.data = data;
        this.isLoading = false;
      },
      error: () => {
        this.errorMessage = 'Failed to load vacancies. Please try again later.';
        this.isLoading = false;
      }
    });
  }

  onRowClick(vacancy: Vacancy): void {
    console.log('Vacancy object:', vacancy);
    const vacancyId = vacancy?.vacancyId?.trim();

    if (vacancyId) {
      this.router.navigate(['/home/applyvacancy'], { state: { vacancyId } })
        .then(success => {
          console.log('Navigation success:', success);
        })
        .catch(err => {
          console.error('Navigation error:', err);
          this.errorMessage = 'Navigation failed. Please try again.';
        });
    } else {
      console.error('Invalid vacancyId:', vacancy?.vacancyId);
      this.errorMessage = 'Cannot navigate: Invalid vacancy ID';
    }
  }


}