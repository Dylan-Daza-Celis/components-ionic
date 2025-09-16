import { Component, OnInit } from '@angular/core';
import { DataService } from './services/data.service';
import { MenuController } from '@ionic/angular';
import { Componente } from './Interfaces/interfaces';
import { Observable } from 'rxjs/internal/Observable';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
export class AppComponent implements OnInit {

  componentes: Observable<Componente[]> | undefined;
    constructor(private menuCrl: MenuController,
      private dataService: DataService
    ) { }

    ngOnInit() {
      this.componentes = this.dataService.getMenuOpts();
    }
}
