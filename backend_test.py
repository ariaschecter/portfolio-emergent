#!/usr/bin/env python3
"""
ARLX Portfolio Backend API Test Suite
Tests all backend endpoints for the portfolio application
"""

import requests
import json
import sys
import os
from datetime import datetime

# Get backend URL from frontend environment
BACKEND_URL = "https://career-hub-77.preview.emergentagent.com/api"

class Colors:
    GREEN = '\033[92m'
    RED = '\033[91m'
    YELLOW = '\033[93m'
    BLUE = '\033[94m'
    ENDC = '\033[0m'
    BOLD = '\033[1m'

def print_success(message):
    print(f"{Colors.GREEN}✅ {message}{Colors.ENDC}")

def print_error(message):
    print(f"{Colors.RED}❌ {message}{Colors.ENDC}")

def print_warning(message):
    print(f"{Colors.YELLOW}⚠️  {message}{Colors.ENDC}")

def print_info(message):
    print(f"{Colors.BLUE}ℹ️  {message}{Colors.ENDC}")

def print_header(message):
    print(f"\n{Colors.BOLD}{Colors.BLUE}{'='*60}{Colors.ENDC}")
    print(f"{Colors.BOLD}{Colors.BLUE}{message}{Colors.ENDC}")
    print(f"{Colors.BOLD}{Colors.BLUE}{'='*60}{Colors.ENDC}")

class APITester:
    def __init__(self, base_url):
        self.base_url = base_url
        self.session = requests.Session()
        self.test_results = {
            'passed': 0,
            'failed': 0,
            'errors': []
        }

    def test_endpoint(self, method, endpoint, expected_status=200, data=None, description=""):
        """Test a single endpoint"""
        url = f"{self.base_url}{endpoint}"
        
        try:
            print_info(f"Testing {method} {endpoint} - {description}")
            
            if method.upper() == 'GET':
                response = self.session.get(url)
            elif method.upper() == 'POST':
                response = self.session.post(url, json=data)
            elif method.upper() == 'PUT':
                response = self.session.put(url, json=data)
            elif method.upper() == 'DELETE':
                response = self.session.delete(url)
            else:
                raise ValueError(f"Unsupported method: {method}")

            # Check status code
            if response.status_code == expected_status:
                print_success(f"Status Code: {response.status_code}")
                
                # Try to parse JSON response
                try:
                    json_response = response.json()
                    print_success(f"Valid JSON Response: {json.dumps(json_response, indent=2)[:200]}...")
                    self.test_results['passed'] += 1
                    return json_response
                except json.JSONDecodeError:
                    print_warning("Response is not valid JSON")
                    print_info(f"Response text: {response.text[:200]}...")
                    self.test_results['passed'] += 1
                    return response.text
                    
            else:
                print_error(f"Expected status {expected_status}, got {response.status_code}")
                print_error(f"Response: {response.text[:200]}...")
                self.test_results['failed'] += 1
                self.test_results['errors'].append(f"{method} {endpoint}: Expected {expected_status}, got {response.status_code}")
                return None
                
        except requests.exceptions.RequestException as e:
            print_error(f"Request failed: {str(e)}")
            self.test_results['failed'] += 1
            self.test_results['errors'].append(f"{method} {endpoint}: Request failed - {str(e)}")
            return None
        except Exception as e:
            print_error(f"Unexpected error: {str(e)}")
            self.test_results['failed'] += 1
            self.test_results['errors'].append(f"{method} {endpoint}: Unexpected error - {str(e)}")
            return None

    def validate_response_structure(self, response, expected_fields, description=""):
        """Validate response structure contains expected fields"""
        if not response:
            print_error(f"Cannot validate structure - no response data")
            return False
            
        print_info(f"Validating response structure - {description}")
        
        if isinstance(response, list):
            if len(response) > 0:
                response = response[0]  # Check first item in array
            else:
                print_warning("Empty array response - cannot validate structure")
                return True
        
        missing_fields = []
        for field in expected_fields:
            if field not in response:
                missing_fields.append(field)
        
        if missing_fields:
            print_error(f"Missing fields: {missing_fields}")
            return False
        else:
            print_success(f"All expected fields present: {expected_fields}")
            return True

    def run_all_tests(self):
        """Run all API tests"""
        print_header("ARLX Portfolio Backend API Test Suite")
        print_info(f"Testing backend at: {self.base_url}")
        
        # 1. Basic Health Checks
        print_header("1. Basic Health Checks")
        
        # Test root endpoint
        self.test_endpoint('GET', '/', 200, description="API root endpoint")
        
        # Test health check
        self.test_endpoint('GET', '/health', 200, description="Health check endpoint")
        
        # 2. Profile Management Tests
        print_header("2. Profile Management Tests")
        
        # Get profile (might return 404 if no profile exists, or 200 if profile exists)
        profile_response = self.test_endpoint('GET', '/profile', expected_status=200, description="Get profile data")
        
        if profile_response:
            # Validate profile structure
            expected_profile_fields = ['name', 'title', 'location', 'email', 'phone', 'bio', 'socialLinks']
            self.validate_response_structure(profile_response, expected_profile_fields, "Profile structure")
        
        # 3. Experience Management Tests
        print_header("3. Experience Management Tests")
        
        # Get experiences
        experiences_response = self.test_endpoint('GET', '/experiences', 200, description="Get all experiences")
        
        if experiences_response and isinstance(experiences_response, list) and len(experiences_response) > 0:
            # Validate experience structure
            expected_experience_fields = ['company', 'position', 'duration', 'technologies']
            self.validate_response_structure(experiences_response, expected_experience_fields, "Experience structure")
        
        # 4. Education Management Tests
        print_header("4. Education Management Tests")
        
        # Get education
        education_response = self.test_endpoint('GET', '/education', 200, description="Get education records")
        
        if education_response and isinstance(education_response, list) and len(education_response) > 0:
            # Validate education structure
            expected_education_fields = ['institution', 'degree', 'duration', 'description']
            self.validate_response_structure(education_response, expected_education_fields, "Education structure")
        
        # 5. Skills Management Tests
        print_header("5. Skills Management Tests")
        
        # Get skills grouped by category
        skills_response = self.test_endpoint('GET', '/skills', 200, description="Get skills grouped by category")
        
        if skills_response and isinstance(skills_response, dict):
            # Validate skills categories
            expected_categories = ['Frontend', 'Backend', 'Database', 'DevOps']
            missing_categories = []
            for category in expected_categories:
                if category not in skills_response:
                    missing_categories.append(category)
            
            if missing_categories:
                print_warning(f"Missing skill categories: {missing_categories}")
            else:
                print_success(f"All expected skill categories present: {expected_categories}")
        
        # Get flat skills list
        flat_skills_response = self.test_endpoint('GET', '/skills/flat', 200, description="Get flat skills list")
        
        if flat_skills_response and isinstance(flat_skills_response, list) and len(flat_skills_response) > 0:
            # Validate skill structure
            expected_skill_fields = ['name', 'level', 'category']
            self.validate_response_structure(flat_skills_response, expected_skill_fields, "Skill structure")
        
        # 6. Contact Form Tests
        print_header("6. Contact Form Tests")
        
        # Test contact form submission
        contact_data = {
            "name": "Alex Rodriguez",
            "email": "alex.rodriguez@example.com",
            "message": "Hello! I'm interested in discussing potential collaboration opportunities. Your portfolio looks impressive and I'd love to connect."
        }
        
        contact_response = self.test_endpoint('POST', '/contact', 200, contact_data, "Contact form submission")
        
        if contact_response:
            # Validate contact response structure
            expected_contact_fields = ['message', 'success']
            self.validate_response_structure(contact_response, expected_contact_fields, "Contact response structure")
        
        # 7. Test Results Summary
        print_header("Test Results Summary")
        
        total_tests = self.test_results['passed'] + self.test_results['failed']
        success_rate = (self.test_results['passed'] / total_tests * 100) if total_tests > 0 else 0
        
        print_info(f"Total Tests: {total_tests}")
        print_success(f"Passed: {self.test_results['passed']}")
        print_error(f"Failed: {self.test_results['failed']}")
        print_info(f"Success Rate: {success_rate:.1f}%")
        
        if self.test_results['errors']:
            print_header("Error Details")
            for error in self.test_results['errors']:
                print_error(error)
        
        return self.test_results['failed'] == 0

def main():
    """Main test execution"""
    print_info(f"Starting ARLX Portfolio Backend API Tests")
    print_info(f"Backend URL: {BACKEND_URL}")
    
    tester = APITester(BACKEND_URL)
    success = tester.run_all_tests()
    
    if success:
        print_success("\n🎉 All tests passed!")
        sys.exit(0)
    else:
        print_error(f"\n💥 {tester.test_results['failed']} test(s) failed!")
        sys.exit(1)

if __name__ == "__main__":
    main()