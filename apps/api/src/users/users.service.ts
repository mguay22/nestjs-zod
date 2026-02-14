import { Injectable, NotFoundException } from "@nestjs/common";
import { randomUUID } from "crypto";

@Injectable()
export class UsersService {
  private users: any[] = [
    {
      id: randomUUID(),
      name: "Alice Johnson",
      email: "alice@example.com",
      age: 30,
      role: "admin",
      createdAt: new Date("2024-01-15").toISOString(),
    },
    {
      id: randomUUID(),
      name: "Bob Smith",
      email: "bob@example.com",
      age: 25,
      role: "user",
      createdAt: new Date("2024-02-20").toISOString(),
    },
  ];

  findAll(): any[] {
    return this.users;
  }

  findOne(id: string): any {
    const user = this.users.find((u) => u.id === id);
    if (!user) {
      throw new NotFoundException(`User with id "${id}" not found`);
    }
    return user;
  }

  create(data: any): any {
    const user: any = {
      id: randomUUID(),
      ...data,
      createdAt: new Date().toISOString(),
    };
    this.users.push(user);
    return user;
  }

  update(id: string, data: any): any {
    const index = this.users.findIndex((u) => u.id === id);
    if (index === -1) {
      throw new NotFoundException(`User with id "${id}" not found`);
    }
    this.users[index] = { ...this.users[index], ...data };
    return this.users[index];
  }

  remove(id: string): void {
    const index = this.users.findIndex((u) => u.id === id);
    if (index === -1) {
      throw new NotFoundException(`User with id "${id}" not found`);
    }
    this.users.splice(index, 1);
  }
}
