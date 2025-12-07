import React from 'react';
import { Asset, AssetStatus, YOLOStatus } from '../types';
import { Wifi, WifiOff, Camera, AlertCircle, MapPin } from 'lucide-react';

interface AssetVerificationProps {
  assets: Asset[];
}

export const AssetVerification: React.FC<AssetVerificationProps> = ({ assets }) => {
  return (
    <div className="space-y-6">
      <header>
        <h2 className="text-2xl font-bold text-slate-800">Physical Asset Verification</h2>
        <p className="text-slate-500">Phase 4: IoT Tracking & Computer Vision (YOLO) Integration</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {assets.map((asset) => (
          <div key={asset.tagId} className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
            <div className="relative h-40 bg-slate-100">
              <img 
                src={asset.imageUrl} 
                alt={asset.name} 
                className="w-full h-full object-cover opacity-90"
              />
              <div className="absolute top-3 right-3">
                 {asset.status === AssetStatus.ONLINE ? (
                   <span className="flex items-center gap-1 px-2 py-1 bg-emerald-500 text-white text-xs font-bold rounded-full shadow">
                     <Wifi className="w-3 h-3" /> Online
                   </span>
                 ) : (
                   <span className="flex items-center gap-1 px-2 py-1 bg-red-500 text-white text-xs font-bold rounded-full shadow">
                     <WifiOff className="w-3 h-3" /> Offline
                   </span>
                 )}
              </div>
            </div>
            
            <div className="p-5 flex-1 flex flex-col">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="font-bold text-slate-800">{asset.name}</h3>
                  <p className="text-xs text-slate-500 font-mono">{asset.tagId}</p>
                </div>
                <div className="text-xs font-medium px-2 py-1 bg-slate-100 text-slate-600 rounded">
                  {asset.category}
                </div>
              </div>

              <div className="space-y-3 mt-4 flex-1">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-slate-400 mt-0.5" />
                  <div>
                    <p className="text-xs text-slate-400">Last Known Location</p>
                    <p className="text-sm font-medium text-slate-700">{asset.location}</p>
                    <p className="text-xs text-slate-400">{new Date(asset.lastOnline).toLocaleDateString()}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-3 border-t border-slate-100">
                  <Camera className="w-4 h-4 text-indigo-500 mt-0.5" />
                  <div className="w-full">
                    <p className="text-xs text-slate-400">Computer Vision Verification</p>
                    <div className="flex justify-between items-center mt-1">
                      <span className={`text-sm font-bold ${
                        asset.yoloStatus === YOLOStatus.ITEM_DETECTED ? 'text-emerald-600' : 
                        asset.yoloStatus === YOLOStatus.EMPTY ? 'text-orange-500' : 'text-red-600'
                      }`}>
                        {asset.yoloStatus}
                      </span>
                      {asset.yoloStatus !== YOLOStatus.ITEM_DETECTED && (
                        <AlertCircle className="w-4 h-4 text-red-500" />
                      )}
                    </div>
                    {/* Logic for Stock Discrepancy */}
                    {asset.yoloStatus === YOLOStatus.EMPTY && asset.status === AssetStatus.ONLINE && (
                       <p className="text-xs text-red-600 mt-1 font-medium bg-red-50 p-1 rounded">
                         Mismatch: System shows Stock > 0
                       </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};