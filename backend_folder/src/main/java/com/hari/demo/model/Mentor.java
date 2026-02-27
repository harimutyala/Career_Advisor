package com.hari.demo.model;

import jakarta.persistence.*;

@Entity
@Table(name = "mentors")
@DiscriminatorValue("MENTOR")
public class Mentor extends User {

    @Column(length = 500)
    private String expertise;

    @Column
    private Integer yearsOfExperience;

    @Column
    private String department;

    public Mentor() {}

    public Mentor(String username, String email, String password) {
        super(username, email, password);
    }

    public Mentor(String username, String email, String password, String expertise, Integer yearsOfExperience, String department) {
        super(username, email, password);
        this.expertise = expertise;
        this.yearsOfExperience = yearsOfExperience;
        this.department = department;
    }

    public String getExpertise() {
        return expertise;
    }

    public void setExpertise(String expertise) {
        this.expertise = expertise;
    }

    public Integer getYearsOfExperience() {
        return yearsOfExperience;
    }

    public void setYearsOfExperience(Integer yearsOfExperience) {
        this.yearsOfExperience = yearsOfExperience;
    }

    public String getDepartment() {
        return department;
    }

    public void setDepartment(String department) {
        this.department = department;
    }

    @Override
    public String getRole() {
        return "MENTOR";
    }
}
