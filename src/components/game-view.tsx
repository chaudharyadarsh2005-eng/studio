"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { Coins, ShieldOff, Footprints, Bot, Play, Square } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { getMotivationalSummary } from "@/app/actions";
import { Skeleton } from "./ui/skeleton";

type StatCardProps = {
  icon: React.ReactNode;
  title: string;
  value: string | number;
  description: string;
};

function StatCard({ icon, title, value, description }: StatCardProps) {
  return (
    <Card className="shadow-lg bg-card/80 backdrop-blur-sm border-primary/20">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        {icon}
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        <p className="text-xs text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
}

export function GameView() {
  const [isRunning, setIsRunning] = useState(false);
  const [dealsClosed, setDealsClosed] = useState(0);
  const [obstaclesAvoided, setObstaclesAvoided] = useState(0);
  const [distanceTravelled, setDistanceTravelled] = useState(0);

  const [motivationalMessage, setMotivationalMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const runInterval = useRef<NodeJS.Timeout | null>(null);
  const cityscapeImage = PlaceHolderImages.find(img => img.id === 'cityscape-background');

  const startRun = () => {
    setIsRunning(true);
    setDealsClosed(0);
    setObstaclesAvoided(0);
    setDistanceTravelled(0);
    setMotivationalMessage(null);

    runInterval.current = setInterval(() => {
      setDistanceTravelled(prev => prev + Math.floor(Math.random() * 5) + 1);
      if (Math.random() < 0.1) {
        setDealsClosed(prev => prev + 1);
      }
      if (Math.random() < 0.05) {
        setObstaclesAvoided(prev => prev + 1);
      }
    }, 500);
  };

  const endRun = async () => {
    if (runInterval.current) {
      clearInterval(runInterval.current);
    }
    setIsRunning(false);
    setIsLoading(true);

    const result = await getMotivationalSummary({
      dealsClosed,
      obstaclesAvoided,
      distanceTravelled,
    });
    
    if (result.success) {
      setMotivationalMessage(result.message);
    } else {
      setMotivationalMessage(result.message); // Show error message
    }
    setIsLoading(false);
  };
  
  useEffect(() => {
    return () => {
      if (runInterval.current) {
        clearInterval(runInterval.current);
      }
    };
  }, []);

  return (
    <div className="w-full max-w-5xl mx-auto space-y-8">
      <div className="relative rounded-xl overflow-hidden shadow-2xl border-4 border-primary/50">
        <div className="absolute inset-0">
          {cityscapeImage && (
            <Image
              src={cityscapeImage.imageUrl}
              alt={cityscapeImage.description}
              data-ai-hint={cityscapeImage.imageHint}
              fill
              className="object-cover"
              priority
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/20 to-background/5" />
        </div>

        <div className="relative p-4 md:p-8">
          <div className="grid gap-4 md:grid-cols-3">
            <StatCard icon={<Coins className="h-4 w-4 text-accent" />} title="Deal Coins" value={dealsClosed} description="Successful sales collected" />
            <StatCard icon={<ShieldOff className="h-4 w-4 text-destructive" />} title="Obstacles Avoided" value={obstaclesAvoided} description="Rejections dodged" />
            <StatCard icon={<Footprints className="h-4 w-4 text-primary" />} title="Distance Travelled" value={`${distanceTravelled}m`} description="Daily hustle progress" />
          </div>
        </div>
      </div>
      
      <div className="flex justify-center">
        {!isRunning ? (
          <Button size="lg" onClick={startRun} className="font-bold text-lg shadow-lg animate-pulse bg-primary hover:bg-primary/90">
            <Play className="mr-2 h-5 w-5" /> Start Your Run
          </Button>
        ) : (
          <Button size="lg" onClick={endRun} variant="destructive" className="font-bold text-lg shadow-lg">
            <Square className="mr-2 h-5 w-5" /> End Run & See Summary
          </Button>
        )}
      </div>

      {(isLoading || motivationalMessage) && (
        <Card className="shadow-lg bg-card/80 backdrop-blur-sm animate-in fade-in-50 duration-500 border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-primary">
              <Bot className="h-6 w-6" />
              Sales Day Summary
            </CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="space-y-2">
                <Skeleton className="h-4 w-full bg-muted/80" />
                <Skeleton className="h-4 w-3/4 bg-muted/80" />
              </div>
            ) : (
              <p className="text-lg text-foreground font-medium leading-relaxed italic">"{motivationalMessage}"</p>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
