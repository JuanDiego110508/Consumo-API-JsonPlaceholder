import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';

import { App } from './app';
import { UsersModule } from './features/users/users-module';

@NgModule({
  declarations: [App],
  imports: [BrowserModule, HttpClientModule, UsersModule],
  providers: [provideBrowserGlobalErrorListeners()],
  bootstrap: [App]
})

export class AppModule { }
