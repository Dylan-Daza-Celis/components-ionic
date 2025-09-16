import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-date-time',
  templateUrl: './date-time.page.html',
  styleUrls: ['./date-time.page.scss'],
  standalone: false,
})
export class DateTimePage implements OnInit {

  fechNaci: Date = new Date();

  customPickerOptions = {
    buttons: [
      {
        text: 'Hola'
      },
      {
        text: 'Mundo'
      },
    ]
  }

  customYearValues = [2020, 2024, 2025, 2026, 2027, 2030, 2040, 2050];


  constructor() { }

  ngOnInit() {
  }
  cambioFecha(event: any) {
    console.log(event);
    console.log(new Date(event.detail.value));
  }



}
