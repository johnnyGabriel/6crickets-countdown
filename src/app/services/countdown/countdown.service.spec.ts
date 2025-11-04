import { TestBed } from '@angular/core/testing';
import { HttpClient } from '@angular/common/http';
import { CountdownService } from './countdown.service';
import { getCountdownApiResponseMock } from '../../../mock/countdownApi';
import { provideZonelessChangeDetection } from '@angular/core';

describe('CountdownService', () => {
  let service: CountdownService;
  let httpClient: jasmine.SpyObj<HttpClient>;

  beforeEach(() => {
    httpClient = jasmine.createSpyObj('HttpClient', ['get']);
    
    TestBed.configureTestingModule({
      providers: [
        CountdownService,
        { provide: HttpClient, useValue: httpClient },
        provideZonelessChangeDetection()
      ]
    });
    
    service = TestBed.inject(CountdownService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should return mock data when API is not enabled', (done) => {
    // Act
    service.get().subscribe(response => {
      // Assert
      expect(response).toBeDefined();
      expect(response.secondsLeft).toBeGreaterThan(0);
      expect(typeof response.secondsLeft).toBe('number');
      
      // Verify mock data matches expected format
      const mockResponse = getCountdownApiResponseMock();
      expect(response).toEqual(mockResponse);
      
      done();
    });
  });

  // This test is commented out as it's for the future API implementation
  // Uncomment when implementing the real API
  /*
  it('should call API endpoint when enabled', (done) => {
    // Arrange
    const mockResponse = { secondsLeft: 42 };
    httpClient.get.and.returnValue(of(mockResponse));

    // Act
    service.get().subscribe(response => {
      // Assert
      expect(httpClient.get).toHaveBeenCalledWith('http://api.host.com/api/deadline');
      expect(response).toEqual(mockResponse);
      done();
    });
  });
  */

  it('should return an Observable of CountdownResponse', (done) => {
    // Act
    const result = service.get();

    // Assert
    expect(result).toBeTruthy();
    
    result.subscribe(response => {
      expect(response).toBeDefined();
      expect('secondsLeft' in response).toBeTruthy();
      done();
    });
  });

  it('should return consistent mock data based on current date', (done) => {
    // Act
    // Call get() twice to ensure consistency
    service.get().subscribe(firstResponse => {
      service.get().subscribe(secondResponse => {
        // Assert
        expect(firstResponse.secondsLeft).toBe(secondResponse.secondsLeft);
        done();
      });
    });
  });
});
