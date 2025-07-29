import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { EmployeeBasicService } from '../../services/employee.service'; // Adjust if needed

@Component({
  selector: 'app-add-employee',
  templateUrl: './add-employee.component.html',
  styleUrls: ['./add-employee.component.css']
})
export class AddEmployeeComponent implements OnInit {
  employeeForm!: FormGroup;

  constructor(private fb: FormBuilder, private empService: EmployeeBasicService) {}

  ngOnInit(): void {
    this.employeeForm = this.fb.group({
      empId: ['', Validators.required],
      firstName: ['', Validators.required],
      middleName: [''],
      lastName: ['', Validators.required],
      salutation: [''],
      dob: ['', Validators.required], // format: yyyy-MM-dd
      emailId: ['', [Validators.email]],
      pNo: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      natureOfAppointment: [''],
      universityId: [''],
      empDeptId: ['', Validators.required],
      empPostId: ['', Validators.required],
      collegeId: ['']
    });
  }

  onSubmit(): void {
    if (this.employeeForm.valid) {
      const formValue = this.employeeForm.value;

      const applicantId = formValue.empId;
      const deptId = formValue.empDeptId;
      const postId = formValue.empPostId;

      const empBasicPayload = {
        empId: formValue.empId,
        firstName: formValue.firstName,
        middleName: formValue.middleName,
        lastName: formValue.lastName,
        salutation: formValue.salutation,
        dob: formValue.dob,
        emailId: formValue.emailId,
        pNo: formValue.pNo,
        natureOfAppointment: formValue.natureOfAppointment,
   /*     universityId: {
          uId: formValue.universityId
        },  */
        empDeptId: {
          deptId: deptId
        },
        empPostId: {
          postId: postId
        },
        collegeId: {
          collegeId: formValue.collegeId
        }
      };

      console.log('Submitting employee:', empBasicPayload);

      this.empService.addEmployeeBasic(applicantId, deptId, postId, empBasicPayload).subscribe({
        next: res => {
          alert('Employee saved successfully');
          this.employeeForm.reset();
        },
        error: err => {
          console.error('Error saving employee:', err);
          alert('Error saving employee');
        }
      });
    } else {
      alert('Form is invalid');
    }
  }
}
