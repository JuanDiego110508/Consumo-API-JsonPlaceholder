import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { UserModel } from '../../features/users/models/user-model';

@Injectable({
    providedIn: 'root'
})
export class UserService {
    private apiUrl = 'https://jsonplaceholder.typicode.com/users';

    constructor(private http: HttpClient) {
        console.log('UserService initialized');
    }

    getUsers(): Observable<UserModel[]> {
        return this.http.get<UserModel[]>(this.apiUrl);
    }
}