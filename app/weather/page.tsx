"use client";

import ProtectedLayout from "@/components/ProtectedLayout";
import StatCard from "@/components/StatCard";
import PageHeader from "@/components/PageHeader";
import { formatNumber } from "@/lib/utils";
import { useWeather } from "@/lib/use-weather";
import { useLanguage } from "@/lib/language-context";
import { Thermometer, Droplets, Wind, Gauge, CloudRain, RefreshCw } from "lucide-react";

export default function WeatherPage() {
  const { weather, error, refresh } = useWeather();
  const { language } = useLanguage();
  const isBangla = language === "bn";

  return (
    <ProtectedLayout>
      <PageHeader
        title={isBangla ? "আবহাওয়া" : "Weather"}
        description={weather
          ? `${weather.place} · ${weather.description} · ${isBangla ? "পর্যবেক্ষণ:" : "observed"} ${new Date(weather.time).toLocaleString()}`
          : isBangla ? "আপনার এলাকার সর্বশেষ আবহাওয়া" : "Latest weather for your area"}
        badge="Live"
        action={
          <button onClick={refresh}
            className="flex items-center gap-2 text-sm bg-white border border-gray-200 text-gray-700 font-medium px-4 py-2 rounded-xl">
            <RefreshCw size={14} /> {isBangla ? "রিফ্রেশ" : "Refresh"}
          </button>
        }
      />
      {!weather ? (
        <p className="text-sm text-gray-500">{error ?? (isBangla ? "লোড হচ্ছে…" : "Loading…")}</p>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
          <StatCard label={isBangla ? "বাতাসের তাপমাত্রা" : "Air temperature"} value={formatNumber(weather.temperature)} unit="°C" icon={<Thermometer size={20} />} />
          <StatCard label={isBangla ? "বাতাসের আর্দ্রতা" : "Air humidity"} value={formatNumber(weather.humidity, 0)} unit="%" icon={<Droplets size={20} />} />
          <StatCard label={isBangla ? "বায়ু চাপ" : "Air pressure"} value={formatNumber(weather.pressure, 0)} unit="hPa" icon={<Gauge size={20} />} />
          <StatCard label={isBangla ? "বাতাসের গতি" : "Wind speed"} value={formatNumber(weather.wind * 3.6)} unit="km/h" icon={<Wind size={20} />} />
          <StatCard label={isBangla ? "বৃষ্টি (১ ঘণ্টা)" : "Rain (last 1 h)"} value={formatNumber(weather.rain_1h)} unit="mm" icon={<CloudRain size={20} />} />
        </div>
      )}
    </ProtectedLayout>
  );
}
