import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';
import { describe, it, expect, beforeEach } from 'vitest';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [
        provideRouter([]) // Esto soluciona el error NG0201 de ActivatedRoute
      ]
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should have the correct title in the signal', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    // Accedemos al valor del signal usando ()
    expect(app['title']()).toEqual('test-web');
  });

  it('should render the logo brand text', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    // Buscamos el texto del logo definido en tu HTML
    expect(compiled.querySelector('.tracking-tight')?.textContent).toContain('ClientAudit');
  });

  it('should render navigation links', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const navLinks = compiled.querySelectorAll('a');
    
    expect(navLinks[0].textContent).toContain('Register Client');
    expect(navLinks[1].textContent).toContain('Audit Dashboard');
  });
});