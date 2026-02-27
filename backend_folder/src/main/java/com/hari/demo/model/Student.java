package com.hari.demo.model;

import jakarta.persistence.*;

@Entity
@Table(name = "students")
@DiscriminatorValue("STUDENT")
public class Student extends User {

    @Column(length = 500)
    private String enrolledCourses;

    @Column
    private String grade;

    @Column
    private Integer yearsOfStudy;

    public Student() {}

    public Student(String username, String email, String password) {
        super(username, email, password);
    }

    public Student(String username, String email, String password, String enrolledCourses, String grade, Integer yearsOfStudy) {
        super(username, email, password);
        this.enrolledCourses = enrolledCourses;
        this.grade = grade;
        this.yearsOfStudy = yearsOfStudy;
    }

    public String getEnrolledCourses() {
        return enrolledCourses;
    }

    public void setEnrolledCourses(String enrolledCourses) {
        this.enrolledCourses = enrolledCourses;
    }

    public String getGrade() {
        return grade;
    }

    public void setGrade(String grade) {
        this.grade = grade;
    }

    public Integer getYearsOfStudy() {
        return yearsOfStudy;
    }

    public void setYearsOfStudy(Integer yearsOfStudy) {
        this.yearsOfStudy = yearsOfStudy;
    }

    @Override
    public String getRole() {
        return "STUDENT";
    }
}
