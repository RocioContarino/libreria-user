import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { User } from './user.model';

@Injectable({ providedIn: 'root' })
export class UserStoreService {
  private selectedUserSubject = new BehaviorSubject<User | null>(null);

  selectedUser$ = this.selectedUserSubject.asObservable();

  setSelectedUser(user: User) {
    this.selectedUserSubject.next(user);
  }

  getSelectedUser(): User | null {
    return this.selectedUserSubject.getValue();
  }
}
