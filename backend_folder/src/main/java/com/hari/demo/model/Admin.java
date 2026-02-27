package com.hari.demo.model;

import jakarta.persistence.*;

@Entity
@Table(name = "admins")
@DiscriminatorValue("ADMIN")
public class Admin extends User {

    @Column(length = 500)
    private String permissions;

    @Column
    private String department;

    @Column
    private Boolean canManageUsers = false;

    public Admin() {}

    public Admin(String username, String email, String password) {
        super(username, email, password);
    }

    public Admin(String username, String email, String password, String permissions, String department, Boolean canManageUsers) {
        super(username, email, password);
        this.permissions = permissions;
        this.department = department;
        this.canManageUsers = canManageUsers;
    }

    public String getPermissions() {
        return permissions;
    }

    public void setPermissions(String permissions) {
        this.permissions = permissions;
    }

    public String getDepartment() {
        return department;
    }

    public void setDepartment(String department) {
        this.department = department;
    }

    public Boolean getCanManageUsers() {
        return canManageUsers;
    }

    public void setCanManageUsers(Boolean canManageUsers) {
        this.canManageUsers = canManageUsers;
    }

    @Override
    public String getRole() {
        return "ADMIN";
    }
}
