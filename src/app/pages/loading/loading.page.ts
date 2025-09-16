import { Component, OnInit } from '@angular/core';
import { LoadingController } from '@ionic/angular';

@Component({
  selector: 'app-loading',
  templateUrl: './loading.page.html',
  styleUrls: ['./loading.page.scss'],
  standalone: false,
})
export class LoadingPage implements OnInit {

  loading: HTMLIonLoadingElement | undefined;

  constructor(private loadingCtrl: LoadingController) { }

  ngOnInit() {
  }

  mostrarLoading() {
    this.presentLoadingWithOptions("Cargando datos");

    setTimeout(() => {
      this.loading?.dismiss();
    }, 2000);

  }

  async presentLoadingWithOptions(message: string) {
     this.loading = await this.loadingCtrl.create({
      message: message,
    });
    await this.loading.present();

    }

}
