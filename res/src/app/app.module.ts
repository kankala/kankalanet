import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations'
import { FormsModule } from '@angular/forms'; //양방향
import { AppRoutingModule } from './app-routing.module';



import { AppComponent } from './app.component';
import { IndexComponent } from './index/index.component';
import { MainComponent } from './index/main/main.component';
import { HistoryComponent } from './index/history/history.component';
import { ArtworkComponent } from './index/artwork/artwork.component';
import { ContactComponent } from './index/contact/contact.component';


import { NavbarComponent } from './index/navbar/navbar.component';

import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';


@NgModule({
  declarations: [
    IndexComponent,
    AppComponent,
    MainComponent,
    HistoryComponent,
    ArtworkComponent,
    NavbarComponent,
    ContactComponent,
  ],
  imports: [
    AppRoutingModule,
    BrowserModule,
    BrowserAnimationsModule,
    FormsModule,
    MatToolbarModule,
    MatButtonModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
