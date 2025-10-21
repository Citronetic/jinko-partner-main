
import { useState } from "react";
import { Search, ChevronDown } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import DateRangeSelector from "./DateRangeSelector";

interface VisibilityFiltersProps {
  selectedDateRange: string;
  setSelectedDateRange: (range: string) => void;
}

const VisibilityFilters = ({ selectedDateRange, setSelectedDateRange }: VisibilityFiltersProps) => {
  const [selectedHotel, setSelectedHotel] = useState("");
  const [selectedModel, setSelectedModel] = useState("");
  const [hotelPopoverOpen, setHotelPopoverOpen] = useState(false);

  const hotels = [
    "Hotel Ritz Paris",
    "Le Meurice",
    "Four Seasons Hotel George V",
    "The Peninsula Paris",
    "Hotel Plaza Athénée",
    "Shangri-La Hotel Paris",
    "Hotel de Crillon",
    "Le Bristol Paris"
  ];

  // const aiModels = [
  //   { value: "neakasa", label: "Neakasa" },
  //   { value: "canton", label: "Canton" },
  //   { value: "catlinkus", label: "Catlinkus" },
  //   { value: "tribit", label: "Tribit" }
  // ];
  const aiModels = [
    { value: "chatgpt", label: "ChatGPT" },
    { value: "gemini", label: "Gemini" },
    { value: "perplexity", label: "Perplexity" }
  ];
  return (
    <div className="flex flex-col sm:flex-row gap-4 mb-6">
      {/* Hotel Filter with Search */}
      {/*<div className="flex flex-col space-y-2">*/}
      {/*  <label className="text-sm font-medium text-gray-300">Filter by Hotel</label>*/}
      {/*  <Popover open={hotelPopoverOpen} onOpenChange={setHotelPopoverOpen}>*/}
      {/*    <PopoverTrigger asChild>*/}
      {/*      <Button*/}
      {/*        variant="outline"*/}
      {/*        role="combobox"*/}
      {/*        aria-expanded={hotelPopoverOpen}*/}
      {/*        className="w-[280px] justify-between bg-gray-800 border-gray-700 text-white hover:bg-gray-700"*/}
      {/*      >*/}
      {/*        {selectedHotel || "Select hotel..."}*/}
      {/*        <ChevronDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />*/}
      {/*      </Button>*/}
      {/*    </PopoverTrigger>*/}
      {/*    <PopoverContent className="w-[280px] p-0 bg-gray-800 border-gray-700">*/}
      {/*      <Command className="bg-gray-800 text-white">*/}
      {/*        <CommandInput placeholder="Search hotels..." className="text-white" />*/}
      {/*        <CommandList>*/}
      {/*          <CommandEmpty>No hotel found.</CommandEmpty>*/}
      {/*          <CommandGroup>*/}
      {/*            <CommandItem*/}
      {/*              value="all"*/}
      {/*              onSelect={() => {*/}
      {/*                setSelectedHotel("");*/}
      {/*                setHotelPopoverOpen(false);*/}
      {/*              }}*/}
      {/*              className="text-gray-300 hover:bg-gray-700 transition-colors data-[selected=true]:bg-gray-700 data-[selected=true]:text-gray-300 focus:bg-gray-700 focus:text-gray-300"*/}
      {/*            >*/}
      {/*              All Hotels*/}
      {/*            </CommandItem>*/}
      {/*            {hotels.map((hotel) => (*/}
      {/*              <CommandItem*/}
      {/*                key={hotel}*/}
      {/*                value={hotel}*/}
      {/*                onSelect={(currentValue) => {*/}
      {/*                  setSelectedHotel(currentValue === selectedHotel ? "" : currentValue);*/}
      {/*                  setHotelPopoverOpen(false);*/}
      {/*                }}*/}
      {/*                className="text-gray-300 hover:bg-gray-700 transition-colors data-[selected=true]:bg-gray-700 data-[selected=true]:text-gray-300 focus:bg-gray-700 focus:text-gray-300"*/}
      {/*              >*/}
      {/*                {hotel}*/}
      {/*              </CommandItem>*/}
      {/*            ))}*/}
      {/*          </CommandGroup>*/}
      {/*        </CommandList>*/}
      {/*      </Command>*/}
      {/*    </PopoverContent>*/}
      {/*  </Popover>*/}
      {/*</div>*/}

      {/* AI Channel Filter */}
      <div className="flex flex-col space-y-2">
        <label className="text-sm font-medium text-gray-300">AI Channel</label>
        <Select value={selectedModel} onValueChange={setSelectedModel}>
          <SelectTrigger className="w-[200px] bg-gray-800 border-gray-700 text-white">
            <SelectValue placeholder="Select channel..." />
          </SelectTrigger>
          <SelectContent className="bg-gray-800 border-gray-700">
            <SelectItem value="all" className="text-white hover:bg-gray-700">All Channels</SelectItem>
            {aiModels.map((model) => (
              <SelectItem
                key={model.value}
                value={model.value}
                className="text-white hover:bg-gray-700"
              >
                {model.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Date Range Selector */}
      <div className="flex flex-col space-y-2">
        <label className="text-sm font-medium text-gray-300">Date Range</label>
        <DateRangeSelector
          selectedRange={selectedDateRange}
          onRangeChange={setSelectedDateRange}
        />
      </div>
    </div>
  );
};

export default VisibilityFilters;
