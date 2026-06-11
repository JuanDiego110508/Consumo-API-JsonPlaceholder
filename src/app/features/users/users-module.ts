import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UsersPage } from './users-page/users-page';
import { UserCard } from './components/user-card/user-card';


@NgModule({
  declarations: [UsersPage, UserCard],
  imports: [CommonModule],
  exports: [UsersPage]
})
export class UsersModule { }
