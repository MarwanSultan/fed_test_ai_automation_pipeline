# VA.gov Test Plan

## Document Information
- **Project**: VA.gov Functional Testing
- **Created**: January 7, 2026
- **Scope**: 12 Major Functional Areas
- **Test Framework**: Playwright (Chromium, Firefox, WebKit)

---

## 1. Test Objectives

- Verify all core VA.gov functionalities work as expected
- Ensure seamless user experience across different features
- Validate data accuracy and security
- Confirm proper error handling and validation
- Test cross-browser compatibility (Chrome, Firefox, Safari)

---

## 2. Scope & Functional Areas

### Functional Area 1: Health Care Access & Management

**Scope**: Apply for care, schedule appointments, refill prescriptions, secure messaging, telehealth, medical records access

**Test Cases**:
| TC# | Test Case | Test Steps | Expected Result | Priority |
|-----|-----------|-----------|-----------------|----------|
| HC-001 | Apply for VA Care | 1. Navigate to HC section2. Click "Apply for Care"3. Enter military service info4. Submit application | Application accepted with confirmation number | P0 |
| HC-002 | Schedule Appointment | 1. Login to portal2. Go to Appointments3. Select facility & date4. Choose appointment type | Appointment scheduled successfully | P0 |
| HC-003 | Refill Prescription | 1. Access prescriptions list2. Select prescription3. Click refill4. Confirm | Refill confirmed with estimated delivery date | P0 |
| HC-004 | Secure Messaging | 1. Open secure messages2. Compose new message3. Add recipient (provider)4. Send | Message sent successfully, recipient notified | P0 |
| HC-005 | Access Medical Records | 1. Go to Medical Records2. Select record type3. Download/view | Records display correctly without errors | P0 |
| HC-006 | Telehealth Appointment | 1. Schedule telehealth visit2. Verify video link3. Join meeting | Video conference initiates properly | P1 |

---

### Functional Area 2: Disability Compensation Claims

**Scope**: File claims, track status, upload documents, check payments, file appeals

**Test Cases**:
| TC# | Test Case | Test Steps | Expected Result | Priority |
|-----|-----------|-----------|-----------------|----------|
| DC-001 | File Disability Claim | 1. Go to Claims section2. Start new claim3. Enter service dates & conditions4. Upload supporting documents5. Submit | Claim submitted with confirmation & claim number | P0 |
| DC-002 | Track Claim Status | 1. View claims list2. Select claim3. Check status timeline | Status displays with current step highlighted | P0 |
| DC-003 | Upload Documents to Claim | 1. Open existing claim2. Go to Documents3. Upload file (PDF/JPG)4. Verify upload | Document uploaded, indexed, and visible in claim | P0 |
| DC-004 | Check Payment Status | 1. Navigate to Payments2. View payment history3. Check pending payments | Accurate payment amounts and dates displayed | P0 |
| DC-005 | File Appeal | 1. Select claim2. Click File Appeal3. Select appeal reason4. Submit | Appeal submitted with reference number | P1 |
| DC-006 | View Decision Letter | 1. Go to Documents2. Find decision letter3. Download | Document downloads without corruption | P1 |

---

### Functional Area 3: Education Benefits (GI Bill)

**Scope**: Apply for GI Bill, check benefit status, transfer benefits, manage training programs

**Test Cases**:
| TC# | Test Case | Test Steps | Expected Result | Priority |
|-----|-----------|-----------|-----------------|----------|
| ED-001 | Apply for GI Bill | 1. Navigate to Education Benefits2. Select GI Bill type3. Enter education info4. Submit application | Application submitted with confirmation number | P0 |
| ED-002 | Check Benefit Status | 1. View benefit status page2. Check remaining balance3. View payment history | Accurate benefit information displayed | P0 |
| ED-003 | Transfer Benefits to Dependent | 1. Go to Transfer Benefits2. Select dependent3. Set transfer amount4. Confirm | Transfer initiated with confirmation | P1 |
| ED-004 | Manage Training Program | 1. Select enrolled program2. Update program details3. Report school changes | Changes saved successfully | P1 |
| ED-005 | View Education Documents | 1. Navigate to Documents2. Download benefits summary | Documents download correctly | P2 |
| ED-006 | Check Remaining Benefits | 1. View benefit status2. See breakdown of used/remaining | Balance calculations accurate | P0 |

---

### Functional Area 4: Home Loan Services

**Scope**: Certificate of Eligibility (COE), purchase loans, refinancing, adapted housing grants

**Test Cases**:
| TC# | Test Case | Test Steps | Expected Result | Priority |
|-----|-----------|-----------|-----------------|----------|
| HL-001 | Request Certificate of Eligibility | 1. Navigate to Home Loans2. Request COE3. Enter military info4. Submit | COE issued, can be downloaded immediately | P0 |
| HL-002 | Apply for Purchase Loan | 1. Start loan application2. Enter property/financial info3. Upload documents4. Submit | Application submitted for processing | P0 |
| HL-003 | Apply for Refinancing | 1. Go to Refinancing section2. Enter current loan info3. Provide new terms4. Submit | Refinance application submitted | P0 |
| HL-004 | Apply for Adapted Housing Grant | 1. Navigate to Grants2. Apply for grant3. Describe modifications needed4. Submit | Grant application submitted with case number | P1 |
| HL-005 | Download COE Document | 1. Request COE2. Download PDF | COE downloads without errors, valid format | P1 |
| HL-006 | Track Loan Status | 1. View pending loans2. Check processing status3. View requirements | Status accurate and timely updated | P1 |

---

### Functional Area 5: Veterans Crisis Line

**Scope**: 24/7 crisis support (988 then press 1), text 838255, online chat, suicide prevention

**Test Cases**:
| TC# | Test Case | Test Steps | Expected Result | Priority |
|-----|-----------|-----------|-----------------|----------|
| VCL-001 | Access Crisis Chat | 1. Find Crisis Line section2. Click "Chat Now"3. Connect to service | Chat window opens, connects to counselor | P0 |
| VCL-002 | Verify Phone Number Display | 1. View Crisis Line page2. Check phone number (988 then 1) | Correct number displayed prominently | P0 |
| VCL-003 | Verify Text Number | 1. Navigate to Crisis section2. Display text number | Text code 838255 clearly shown | P0 |
| VCL-004 | Crisis Resources Available | 1. Go to Crisis section2. View resources3. Access suicide prevention tools | All resources load and are accessible | P0 |
| VCL-005 | Crisis Chat Functionality | 1. Initiate chat2. Send messages3. Receive responses | Chat transmits messages, receives replies | P1 |
| VCL-006 | Mobile Accessibility | 1. Open on mobile device2. Access crisis resources3. Test chat on mobile | All features work on small screens | P1 |

---

### Functional Area 6: Life Insurance

**Scope**: VGLI, SGLI, manage policies, file claims, update beneficiaries

**Test Cases**:
| TC# | Test Case | Test Steps | Expected Result | Priority |
|-----|-----------|-----------|-----------------|----------|
| LI-001 | Enroll in VGLI | 1. Navigate to Life Insurance2. Select VGLI3. Choose coverage level4. Enroll | VGLI enrollment confirmed with effective date | P0 |
| LI-002 | Manage SGLI Policy | 1. Access SGLI policy2. View coverage3. Make changes4. Save | Changes saved and confirmed | P0 |
| LI-003 | Update Beneficiaries | 1. Go to Beneficiary section2. Add/edit beneficiary3. Enter details4. Save | Beneficiary information updated | P0 |
| LI-004 | File Life Insurance Claim | 1. Start claim process2. Enter claim details3. Upload required documents4. Submit | Claim submitted with case number | P1 |
| LI-005 | View Policy Documents | 1. Navigate to Documents2. Download policy summary | Documents download correctly | P1 |
| LI-006 | Pay Insurance Premiums | 1. Go to Payments2. View premium amount3. Make payment | Payment processed successfully | P2 |

---

### Functional Area 7: Burial & Memorial Benefits

**Scope**: Pre-need eligibility, schedule services, order headstones, Presidential Memorial Certificates

**Test Cases**:
| TC# | Test Case | Test Steps | Expected Result | Priority |
|-----|-----------|-----------|-----------------|----------|
| BM-001 | Check Pre-need Eligibility | 1. Go to Burial Benefits2. Check eligibility3. Enter service information | Eligibility status determined and displayed | P1 |
| BM-002 | Pre-plan Burial Services | 1. Start pre-need planning2. Enter preferences3. Select cemetery4. Submit | Pre-need plan created with confirmation | P1 |
| BM-003 | Order Headstone | 1. Go to Headstone section2. Complete application3. Enter inscription4. Submit order | Order submitted with tracking number | P1 |
| BM-004 | Request Presidential Memorial | 1. Navigate to Memorials2. Request Presidential Memorial Certificate3. Submit details | Certificate ordered with delivery timeframe | P2 |
| BM-005 | View Burial Information | 1. Access burial resources2. Review cemetery information3. View benefits information | Information loads and displays correctly | P1 |
| BM-006 | Download Burial Documents | 1. Navigate to Documents2. Download eligibility letter | Documents available and download correctly | P2 |

---

### Functional Area 8: Career Services & Employment

**Scope**: Vocational Rehabilitation & Employment (VR&E), veteran-owned business support, job resources

**Test Cases**:
| TC# | Test Case | Test Steps | Expected Result | Priority |
|-----|-----------|-----------|-----------------|----------|
| CS-001 | Apply for VR&E | 1. Navigate to Career Services2. Select VR&E3. Complete application4. Submit | Application submitted for review | P1 |
| CS-002 | Access Job Resources | 1. Go to Job Resources2. Search jobs3. Filter by location/type | Job listings display with details | P1 |
| CS-003 | Apply for Veteran Business Support | 1. Navigate to Business section2. Select support program3. Apply4. Submit | Application submitted for business support | P1 |
| CS-004 | View Career Development Tools | 1. Access career tools2. Use resume builder3. Complete assessment | Tools function without errors | P2 |
| CS-005 | Check VR&E Case Status | 1. Login2. View VR&E cases3. Check status4. View plan | Case status displays accurately | P1 |
| CS-006 | Download Career Resources | 1. Navigate to Resources2. Download guides3. Access templates | Resources download and open correctly | P2 |

---

### Functional Area 9: Pension Benefits

**Scope**: Veterans pension, survivors pension, aid and attendance benefits

**Test Cases**:
| TC# | Test Case | Test Steps | Expected Result | Priority |
|-----|-----------|-----------|-----------------|----------|
| PB-001 | Apply for Veterans Pension | 1. Navigate to Pension Benefits2. Select Veterans Pension3. Complete application4. Submit | Application submitted with confirmation number | P0 |
| PB-002 | Check Pension Status | 1. View pension status2. Check payment history3. View next payment date | Pension information accurate and current | P0 |
| PB-003 | Apply for Survivor Pension | 1. Go to Survivor Benefits2. Select Survivor Pension3. Provide survivor info4. Submit | Survivor pension application submitted | P1 |
| PB-004 | Request Aid & Attendance | 1. Navigate to Aid & Attendance2. Apply3. Enter health information4. Submit | A&A request submitted for evaluation | P1 |
| PB-005 | Update Income Information | 1. Go to Profile2. Update income details3. Submit changes | Changes saved and acknowledged | P1 |
| PB-006 | View Pension Statements | 1. Navigate to Documents2. Download pension statement | Statement downloads in PDF format | P1 |

---

### Functional Area 10: Records & Documents

**Scope**: DD214, service records, discharge papers, military personnel files

**Test Cases**:
| TC# | Test Case | Test Steps | Expected Result | Priority |
|-----|-----------|-----------|-----------------|----------|
| RD-001 | Request DD214 | 1. Navigate to Records2. Request DD2143. Verify military info4. Submit | DD214 request submitted, status tracked | P0 |
| RD-002 | Access Service Records | 1. Go to Service Records2. View records3. Download | Records display accurately, download works | P0 |
| RD-003 | Download Discharge Papers | 1. Navigate to Discharge Documents2. Select document3. Download | Documents download without errors | P0 |
| RD-004 | Access Military Personnel Files | 1. Go to Personnel Files2. View available files3. Download | Files accessible and downloadable | P1 |
| RD-005 | Request Official Copies | 1. Request official copy2. Choose delivery method3. Submit | Request submitted with confirmation | P1 |
| RD-006 | Track Document Request | 1. View pending requests2. Check status3. View estimated completion | Status updates accurately | P1 |

---

### Functional Area 11: Family & Caregiver Support

**Scope**: Dependent benefits, caregiver support program, CHAMPVA, survivor benefits

**Test Cases**:
| TC# | Test Case | Test Steps | Expected Result | Priority |
|-----|-----------|-----------|-----------------|----------|
| FCS-001 | Add Dependent | 1. Go to Family Info2. Add dependent3. Enter details4. Save | Dependent added to account | P0 |
| FCS-002 | Apply for Caregiver Support | 1. Navigate to Caregiver Program2. Determine eligibility3. Apply4. Submit | Application submitted for review | P1 |
| FCS-003 | Manage CHAMPVA | 1. Go to CHAMPVA section2. View coverage3. Make updates | CHAMPVA information accurate | P0 |
| FCS-004 | Apply for Survivor Benefits | 1. Navigate to Survivor Benefits2. Apply3. Provide family info4. Submit | Survivor benefits application submitted | P1 |
| FCS-005 | View Family Documentation | 1. Access family documents2. Download documents3. Verify accuracy | Documents load and display correctly | P1 |
| FCS-006 | Update Family Information | 1. Go to Family Profile2. Update information3. Save changes | Changes saved and confirmed | P1 |

---

### Functional Area 12: Travel Pay Reimbursement

**Scope**: Submit mileage claims, beneficiary travel program, track reimbursements

**Test Cases**:
| TC# | Test Case | Test Steps | Expected Result | Priority |
|-----|-----------|-----------|-----------------|----------|
| TPR-001 | Submit Mileage Claim | 1. Navigate to Travel Pay2. Submit claim3. Enter mileage/dates4. Submit | Claim submitted with confirmation number | P1 |
| TPR-002 | Apply for Beneficiary Travel | 1. Go to Beneficiary Travel2. Apply3. Provide visit info4. Submit | Application submitted for approval | P1 |
| TPR-003 | Track Reimbursement Status | 1. View submitted claims2. Check status3. View payment date | Status displays accurately | P1 |
| TPR-004 | View Reimbursement History | 1. Go to Payment History2. View past reimbursements3. Download details | History accurate and complete | P1 |
| TPR-005 | Edit Submitted Claim | 1. Find submitted claim2. Edit (if not processed)3. Save changes | Changes saved successfully | P2 |
| TPR-006 | Download Claim Details | 1. Select claim2. Download receipt3. Verify format | Documents download correctly | P2 |

---

## 3. Test Data Requirements

### User Accounts Required
- Active military personnel account
- Veteran with disability rating
- Caregiver account
- Family member account
- Administrator account

### Prerequisite Data
- Valid military service records
- Active email addresses
- Phone numbers
- Mailing addresses
- Service dates and branches
- Disability conditions (for DC tests)
- Education information (for ED tests)
- Financial information (for loan tests)

### Test Environment
- Staging/UAT environment recommended
- Test data should include various scenarios:
  - New applicants
  - Existing beneficiaries
  - Multiple claims
  - Edge cases (incomplete records, etc.)

---

## 4. Testing Strategy

### Approach
- **Unit Testing**: Individual components/forms
- **Integration Testing**: Data flow between systems
- **User Acceptance Testing**: End-to-end workflows
- **Regression Testing**: Existing features after updates
- **Cross-browser Testing**: Chrome, Firefox, Safari

### Test Execution
1. **Phase 1**: Health Care & Disability (P0 - Critical)
2. **Phase 2**: Education, Home Loans, Crisis Line (P0/P1)
3. **Phase 3**: Insurance, Burial, Career Services (P1)
4. **Phase 4**: Pension, Records, Family Support (P0/P1)
5. **Phase 5**: Travel Pay & Edge Cases (P1/P2)

### Success Criteria
- All P0 tests pass: 100%
- All P1 tests pass: ≥95%
- All P2 tests pass: ≥90%
- No critical bugs remain
- Cross-browser compatibility verified
- Performance acceptable (3 second page loads)
- Accessibility compliance (WCAG 2.1 AA)

---

## 5. Risk Assessment

### High Risk Areas
- Payment processing (financial data)
- Medical information access (HIPAA compliance)
- Authentication/security features
- Data persistence across sessions
- Integration with VA backend systems

### Mitigation
- Increase test coverage for high-risk areas
- Perform security testing
- Validate data accuracy in backend
- Test with real-world scenarios
- Perform load testing on high-traffic features

---

## 6. Test Environment Setup (Playwright)

### Installation
```bash
npm install -D @playwright/test
npx playwright install
```

### Running Tests
```bash
npx playwright test
npx playwright test --headed
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

### Test Report
```bash
npx playwright show-report
```

---

## 7. Reporting & Metrics

### Metrics to Track
- Test case pass/fail rate
- Defect severity distribution
- Coverage percentage per feature
- Test execution time
- Regression failures
- Cross-browser compatibility issues

### Defect Categories
- Critical (system down, data loss)
- High (major functionality broken)
- Medium (minor feature issues)
- Low (cosmetic/UI issues)

### Reporting Schedule
- Daily test execution summary
- Weekly defect analysis
- Pre-release quality report
- Post-release monitoring

---

## 8. Appendix: Test Automation Priority

| Priority | Description | Timeline |
|----------|-------------|----------|
| P0 | Critical path workflows, highest value | Week 1-2 |
| P1 | Important features, high value | Week 2-3 |
| P2 | Nice-to-have, lower priority | Week 3-4 |

---

## 9. Sign-Off

| Role | Name | Date | Signature |
|------|------|------|-----------|
| Test Lead | | | |
| QA Manager | | | |
| Product Owner | | | |
| Development Lead | | | |

---

**Document Version**: 1.0  
**Last Updated**: January 7, 2026  
**Next Review**: After Phase 1 completion
