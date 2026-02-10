'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowLeft, Home, Search } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-background via-background to-secondary flex items-center justify-center p-4">
      <div className="relative w-full max-w-2xl">
        {/* Decorative background elements */}
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute top-20 right-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute bottom-20 left-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
        </div>

        {/* Main content */}
        <div className="text-center space-y-8">
          {/* 404 Display */}
          <div className="space-y-4">
            <div className="text-9xl md:text-[120px] font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
              404
            </div>
            <h1 className="text-3xl md:text-5xl font-bold text-foreground">
              Page Not Found
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-md mx-auto">
              Sorry, the page you're looking for doesn't exist or has been moved. Don't worry, we'll help you find your way back.
            </p>
          </div>

          {/* Search suggestion */}
          <div className="bg-card border border-border rounded-lg p-4 md:p-6 inline-block">
            <p className="text-sm text-muted-foreground flex items-center justify-center gap-2">
              <Search className="w-4 h-4" />
              Try searching or use the navigation below
            </p>
          </div>

          {/* Action buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
            <Link href="/">
              <Button size="lg" className="w-full sm:w-auto gap-2 bg-primary hover:bg-primary/90">
                <Home className="w-5 h-5" />
                Go Home
              </Button>
            </Link>
            <Button
              size="lg"
              variant="outline"
              onClick={() => window.history.back()}
              className="w-full sm:w-auto gap-2"
            >
              <ArrowLeft className="w-5 h-5" />
              Go Back
            </Button>
          </div>

          {/* Additional help text */}
          <div className="pt-4 border-t border-border">
            <p className="text-sm text-muted-foreground mb-4">
              Here are some helpful links:
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Link href="/">
                <Button variant="ghost" size="sm">
                  Home
                </Button>
              </Link>
              <Link href="/latest-updates">
                <Button variant="ghost" size="sm">
                  Latest Updates
                </Button>
              </Link>
              <a href="mailto:Abhishekkumar82673@gmail.com">
                <Button variant="ghost" size="sm">
                  Contact Us
                </Button>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
