import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserService } from '../services/user.service';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.css']
})
export class UsersComponent implements OnInit {

  users: any[] = [];
  filteredUsers: any[] = [];

  searchText = '';
  loading = false;
  error = false;

  sortAsc = true;

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.fetchUsers();
  }

  fetchUsers() {
    this.loading = true;
    this.userService.getUsers().subscribe({
      next: (data) => {
        this.users = data;
        this.filteredUsers = data;
        this.loading = false;
      },
      error: () => {
        this.error = true;
        this.loading = false;
      }
    });
  }

  filterUsers() {
    const text = this.searchText.toLowerCase();
    this.filteredUsers = this.users.filter(user =>
      user.name.toLowerCase().includes(text) ||
      user.email.toLowerCase().includes(text)
    );
  }

  sortBy(field: 'name' | 'company') {
    this.sortAsc = !this.sortAsc;

    this.filteredUsers.sort((a, b) => {
      const valueA = field === 'company' ? a.company.name : a.name;
      const valueB = field === 'company' ? b.company.name : b.name;

      return this.sortAsc
        ? valueA.localeCompare(valueB)
        : valueB.localeCompare(valueA);
    });
  }
}
