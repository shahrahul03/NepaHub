import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Package, Truck, MapPin, Calendar, Clock, Check, AlertCircle, Search, Plus, ChevronRight, Phone, Mail, Weight, Box, ArrowLeft, RefreshCw, X } from 'lucide-react'
import { PageTransition } from '@/components/layout/Layout'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Separator } from '@/components/ui/separator'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { cn } from '@/lib/utils'

type TabId = 'shipments' | 'pickups' | 'tracking'
type ShipmentStatus = 'pending' | 'picked-up' | 'in-transit' | 'out-for-delivery' | 'delivered' | 'failed'
type PickupStatus = 'scheduled' | 'completed' | 'cancelled'

interface Shipment {
  id: string
  orderId: string
  customer: string
  items: string
  destination: string
  status: ShipmentStatus
  carrier: string
  trackingNumber: string
  date: string
  estimatedDelivery: string
  weight: string
  dimensions: string
  carrierPhone: string
  carrierEmail: string
}

interface PickupRequest {
  id: string
  orderId: string
  address: string
  scheduledDate: string
  timeSlot: string
  status: PickupStatus
  items: number
}

interface TrackingEvent {
  label: string
  status: ShipmentStatus
  date: string
  description: string
  completed: boolean
  active: boolean
}

const tabs: { id: TabId; label: string; icon: React.ElementType }[] = [
  { id: 'shipments', label: 'Shipments', icon: Package },
  { id: 'pickups', label: 'Pickup Requests', icon: Truck },
  { id: 'tracking', label: 'Tracking', icon: MapPin },
]

const statusConfig: Record<ShipmentStatus, { label: string; variant: 'warning' | 'info' | 'accent' | 'primary' | 'success' | 'error' }> = {
  'pending': { label: 'Pending', variant: 'warning' },
  'picked-up': { label: 'Picked Up', variant: 'info' },
  'in-transit': { label: 'In Transit', variant: 'accent' },
  'out-for-delivery': { label: 'Out for Delivery', variant: 'primary' },
  'delivered': { label: 'Delivered', variant: 'success' },
  'failed': { label: 'Failed', variant: 'error' },
}

const pickupStatusConfig: Record<PickupStatus, { label: string; variant: 'warning' | 'success' | 'error' }> = {
  'scheduled': { label: 'Scheduled', variant: 'warning' },
  'completed': { label: 'Completed', variant: 'success' },
  'cancelled': { label: 'Cancelled', variant: 'error' },
}

const mockShipments: Shipment[] = [
  { id: 'SHP-1024', orderId: 'ORD-4521', customer: 'Anita Sharma', items: 'Hiking Boots Pro (1)', destination: 'Kathmandu', status: 'delivered', carrier: 'DHL Nepal', trackingNumber: 'DH-78901-NA', date: '2026-06-20', estimatedDelivery: '2026-06-24', weight: '1.2 kg', dimensions: '35×25×15 cm', carrierPhone: '+977-1-4XXXXXX', carrierEmail: 'support@dhl.com.np' },
  { id: 'SHP-1023', orderId: 'ORD-4518', customer: 'Ramesh KC', items: 'Wool Pashmina (2), Dhaka Top (1)', destination: 'Pokhara', status: 'in-transit', carrier: 'Nepal Cargo', trackingNumber: 'NC-4512-KTM', date: '2026-06-19', estimatedDelivery: '2026-06-26', weight: '2.8 kg', dimensions: '40×30×20 cm', carrierPhone: '+977-1-5XXXXXX', carrierEmail: 'tracking@nepalcargo.com' },
  { id: 'SHP-1022', orderId: 'ORD-4515', customer: 'Sita Rai', items: 'Leather Sandals (2)', destination: 'Biratnagar', status: 'picked-up', carrier: 'Pathao Parcel', trackingNumber: 'PP-3321-BRT', date: '2026-06-18', estimatedDelivery: '2026-06-27', weight: '0.9 kg', dimensions: '30×20×12 cm', carrierPhone: '+977-980-XXXXXXX', carrierEmail: 'parcel@pathao.com' },
  { id: 'SHP-1021', orderId: 'ORD-4512', customer: 'Binod Thapa', items: 'Cotton Tote Bag (3)', destination: 'Chitwan', status: 'pending', carrier: 'Nepal Cargo', trackingNumber: 'NC-2114-CTW', date: '2026-06-17', estimatedDelivery: '2026-06-28', weight: '1.5 kg', dimensions: '35×25×10 cm', carrierPhone: '+977-1-5XXXXXX', carrierEmail: 'tracking@nepalcargo.com' },
  { id: 'SHP-1020', orderId: 'ORD-4509', customer: 'Maya Gurung', items: 'Handmade Ceramic Mug (4)', destination: 'Lalitpur', status: 'out-for-delivery', carrier: 'DHL Nepal', trackingNumber: 'DH-55678-NA', date: '2026-06-16', estimatedDelivery: '2026-06-23', weight: '3.2 kg', dimensions: '45×35×25 cm', carrierPhone: '+977-1-4XXXXXX', carrierEmail: 'support@dhl.com.np' },
  { id: 'SHP-1019', orderId: 'ORD-4507', customer: 'Prakash Adhikari', items: 'Running Shoes (1)', destination: 'Butwal', status: 'failed', carrier: 'Express Post', trackingNumber: 'EP-9012-BTL', date: '2026-06-15', estimatedDelivery: '2026-06-22', weight: '1.4 kg', dimensions: '38×28×14 cm', carrierPhone: '+977-71-5XXXXX', carrierEmail: 'help@expresspost.com' },
  { id: 'SHP-1018', orderId: 'ORD-4504', customer: 'Deepa Mishra', items: 'Silk Scarf (2), Earrings (3)', destination: 'Janakpur', status: 'delivered', carrier: 'Pathao Parcel', trackingNumber: 'PP-1189-JNK', date: '2026-06-14', estimatedDelivery: '2026-06-18', weight: '0.6 kg', dimensions: '25×18×8 cm', carrierPhone: '+977-980-XXXXXXX', carrierEmail: 'parcel@pathao.com' },
  { id: 'SHP-1017', orderId: 'ORD-4501', customer: 'Raj Kumar', items: 'Outdoor Jacket (1)', destination: 'Dharan', status: 'in-transit', carrier: 'DHL Nepal', trackingNumber: 'DH-33445-NA', date: '2026-06-13', estimatedDelivery: '2026-06-25', weight: '1.8 kg', dimensions: '40×30×18 cm', carrierPhone: '+977-1-4XXXXXX', carrierEmail: 'support@dhl.com.np' },
  { id: 'SHP-1016', orderId: 'ORD-4498', customer: 'Sunita Dhakal', items: 'Bamboo Basket (1), Tote Bag (2)', destination: 'Nepalgunj', status: 'pending', carrier: 'Nepal Cargo', trackingNumber: 'NC-7712-NPG', date: '2026-06-12', estimatedDelivery: '2026-06-29', weight: '4.1 kg', dimensions: '50×40×30 cm', carrierPhone: '+977-1-5XXXXXX', carrierEmail: 'tracking@nepalcargo.com' },
  { id: 'SHP-1015', orderId: 'ORD-4495', customer: 'Kiran Basnet', items: 'Wool Beanie (5)', destination: 'Hetauda', status: 'delivered', carrier: 'Pathao Parcel', trackingNumber: 'PP-5544-HTD', date: '2026-06-11', estimatedDelivery: '2026-06-15', weight: '0.4 kg', dimensions: '20×15×10 cm', carrierPhone: '+977-980-XXXXXXX', carrierEmail: 'parcel@pathao.com' },
]

const mockPickups: PickupRequest[] = [
  { id: 'PKP-001', orderId: 'ORD-4521', address: 'Thamel, Kathmandu', scheduledDate: '2026-06-22', timeSlot: '10:00 - 12:00', status: 'scheduled', items: 1 },
  { id: 'PKP-002', orderId: 'ORD-4518', address: 'Boudha, Kathmandu', scheduledDate: '2026-06-21', timeSlot: '14:00 - 16:00', status: 'completed', items: 3 },
  { id: 'PKP-003', orderId: 'ORD-4515', address: 'Lalitpur', scheduledDate: '2026-06-20', timeSlot: '09:00 - 11:00', status: 'completed', items: 2 },
  { id: 'PKP-004', orderId: 'ORD-4512', address: 'Baneshwor, Kathmandu', scheduledDate: '2026-06-25', timeSlot: '13:00 - 15:00', status: 'scheduled', items: 3 },
  { id: 'PKP-005', orderId: 'ORD-4509', address: 'Patan Durbar Square', scheduledDate: '2026-06-19', timeSlot: '11:00 - 13:00', status: 'cancelled', items: 4 },
  { id: 'PKP-006', orderId: 'ORD-4507', address: 'Baluwatar, Kathmandu', scheduledDate: '2026-06-23', timeSlot: '15:00 - 17:00', status: 'scheduled', items: 1 },
]

const getTrackingEvents = (status: ShipmentStatus): TrackingEvent[] => {
  const all: { label: string; status: ShipmentStatus }[] = [
    { label: 'Requested', status: 'pending' },
    { label: 'Picked Up', status: 'picked-up' },
    { label: 'In Transit', status: 'in-transit' },
    { label: 'Out for Delivery', status: 'out-for-delivery' },
    { label: 'Delivered', status: 'delivered' },
  ]
  const order = ['pending', 'picked-up', 'in-transit', 'out-for-delivery', 'delivered']
  const currentIdx = order.indexOf(status)
  return all.map((e, i) => ({
    ...e,
    date: '',
    description: '',
    completed: i <= currentIdx,
    active: i === currentIdx,
  }))
}

export default function LogisticsPage() {
  const [activeTab, setActiveTab] = useState<TabId>('shipments')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedShipment, setSelectedShipment] = useState<Shipment | null>(null)
  const [showSchedulePickup, setShowSchedulePickup] = useState(false)

  const filteredShipments = mockShipments.filter(s =>
    s.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.orderId.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.customer.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleTrackShipment = (shipment: Shipment) => {
    setSelectedShipment(shipment)
    setActiveTab('tracking')
  }

  const renderTabBar = () => (
    <div className="flex items-center gap-1 p-1 bg-white rounded-xl border border-neutral-200 shadow-sm mb-6">
      {tabs.map(tab => {
        const Icon = tab.icon
        const isActive = activeTab === tab.id
        return (
          <Button
            key={tab.id}
            onClick={() => { setActiveTab(tab.id); if (tab.id !== 'tracking') setSelectedShipment(null) }}
            variant="ghost"
            className={cn(
              'gap-2 px-4 py-2.5 text-sm',
              isActive && 'bg-[#0F172A] text-white shadow-sm hover:bg-[#0F172A]',
            )}
          >
            <Icon className="w-4 h-4" />
            {tab.label}
          </Button>
        )
      })}
    </div>
  )

  const renderShipmentsTab = () => (
    <motion.div
      key="shipments"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex items-center justify-between mb-5">
        <div className="relative w-full max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
          <Input
            className="pl-9"
            placeholder="Search shipments..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
          />
        </div>
        <Button variant="default" className="gap-2">
          <Plus className="w-4 h-4" />
          Create Shipment
        </Button>
      </div>

      <Card className="border-neutral-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-sm">
            <thead>
              <tr className="border-b border-neutral-100 bg-neutral-50/50">
                {['Shipment ID', 'Order ID', 'Customer', 'Items', 'Destination', 'Status', 'Carrier', 'Tracking', 'Date'].map(h => (
                  <th key={h} className="text-left px-4 py-3 font-medium text-neutral-500 text-xs uppercase tracking-wider whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filteredShipments.map((shipment, idx) => {
                const statusInfo = statusConfig[shipment.status]
                return (
                  <motion.tr
                    key={shipment.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.03, duration: 0.3 }}
                    onClick={() => handleTrackShipment(shipment)}
                    className="border-b border-neutral-50 hover:bg-[#F59E0B]/5 cursor-pointer transition-colors last:border-none"
                  >
                    <td className="px-4 py-3 font-medium text-[#0F172A] whitespace-nowrap">{shipment.id}</td>
                    <td className="px-4 py-3 text-neutral-600 whitespace-nowrap">{shipment.orderId}</td>
                    <td className="px-4 py-3 text-neutral-600 whitespace-nowrap">{shipment.customer}</td>
                    <td className="px-4 py-3 text-neutral-600 max-w-[180px] truncate">{shipment.items}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1.5 text-neutral-600">
                        <MapPin className="w-3.5 h-3.5 text-neutral-400" />
                        {shipment.destination}
                      </div>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <Badge variant={statusInfo.variant} className="text-[10px] px-2.5 py-0.5">{statusInfo.label}</Badge>
                    </td>
                    <td className="px-4 py-3 text-neutral-600 whitespace-nowrap">{shipment.carrier}</td>
                    <td className="px-4 py-3">
                      <span className="font-mono text-xs text-neutral-500">{shipment.trackingNumber}</span>
                    </td>
                    <td className="px-4 py-3 text-neutral-500 whitespace-nowrap">{shipment.date}</td>
                  </motion.tr>
                )
              })}
            </tbody>
          </table>
        </div>
        {filteredShipments.length === 0 && (
          <div className="text-center py-12 text-neutral-400 text-sm">
            No shipments found matching your search
          </div>
        )}
      </Card>
    </motion.div>
  )

  const renderPickupsTab = () => (
    <motion.div
      key="pickups"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-lg font-semibold text-[#0F172A]">Pickup Requests</h3>
        <Button variant="accent" className="gap-2" onClick={() => setShowSchedulePickup(true)}>
          <Calendar className="w-4 h-4" />
          Schedule Pickup
        </Button>
      </div>

      <AnimatePresence>
        {showSchedulePickup && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden mb-5"
          >
            <Card className="border-[#F59E0B]/30 bg-[#F59E0B]/5">
              <CardContent className="p-5">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-sm font-semibold text-[#0F172A]">Schedule a New Pickup</h4>
                  <Button variant="ghost" size="icon" onClick={() => setShowSchedulePickup(false)} className="h-8 w-8 text-neutral-400 hover:text-error">
                    <X className="w-4 h-4" />
                  </Button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="grid gap-1.5">
                    <label className="text-xs font-medium text-neutral-600">Order ID</label>
                    <select className="flex h-10 w-full rounded-lg border border-border bg-white px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                      <option>ORD-4521</option>
                      <option>ORD-4518</option>
                      <option>ORD-4515</option>
                      <option>ORD-4512</option>
                    </select>
                  </div>
                  <div className="grid gap-1.5">
                    <label className="text-xs font-medium text-neutral-600">Date</label>
                    <Input type="date" defaultValue="2026-06-25" />
                  </div>
                  <div className="grid gap-1.5">
                    <label className="text-xs font-medium text-neutral-600">Time Slot</label>
                    <select className="flex h-10 w-full rounded-lg border border-border bg-white px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                      <option>09:00 - 11:00</option>
                      <option>11:00 - 13:00</option>
                      <option>13:00 - 15:00</option>
                      <option>15:00 - 17:00</option>
                    </select>
                  </div>
                </div>
                <div className="flex justify-end mt-4 gap-2">
                  <Button variant="ghost" onClick={() => setShowSchedulePickup(false)}>Cancel</Button>
                  <Button variant="default" onClick={() => setShowSchedulePickup(false)}>Confirm Pickup</Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="space-y-3">
        {mockPickups.map((pickup, idx) => {
          const statusInfo = pickupStatusConfig[pickup.status]
          return (
            <motion.div
              key={pickup.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.04, duration: 0.3 }}
            >
              <Card className="border-neutral-200 hover:border-[#F59E0B]/30 transition-all cursor-pointer">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3">
                      <div className={cn(
                        'w-10 h-10 rounded-lg flex items-center justify-center shrink-0',
                        pickup.status === 'scheduled' ? 'bg-[#F59E0B]/10' : pickup.status === 'completed' ? 'bg-[#10B981]/10' : 'bg-red-50',
                      )}>
                        <Truck className={cn(
                          'w-5 h-5',
                          pickup.status === 'scheduled' ? 'text-[#F59E0B]' : pickup.status === 'completed' ? 'text-[#10B981]' : 'text-red-500',
                        )} />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-sm font-semibold text-[#0F172A]">{pickup.id}</span>
                          <Badge variant={statusInfo.variant} className="text-[10px] px-2 py-0.5">{statusInfo.label}</Badge>
                        </div>
                        <p className="text-xs text-neutral-500">
                          Order <span className="font-medium text-neutral-600">{pickup.orderId}</span> &middot; {pickup.items} item{pickup.items > 1 ? 's' : ''}
                        </p>
                        <p className="text-xs text-neutral-400 mt-1 flex items-center gap-1">
                          <MapPin className="w-3 h-3" /> {pickup.address}
                        </p>
                        <p className="text-xs text-neutral-400 flex items-center gap-1 mt-0.5">
                          <Calendar className="w-3 h-3" /> {pickup.scheduledDate} &middot; {pickup.timeSlot}
                        </p>
                      </div>
                    </div>
                    {pickup.status === 'scheduled' && (
                      <Button variant="ghost" size="sm" className="text-error hover:text-error hover:bg-red-50">
                        Cancel
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </div>
    </motion.div>
  )

  const renderTrackingTab = () => {
    const events = selectedShipment ? getTrackingEvents(selectedShipment.status) : []

    return (
      <motion.div
        key="tracking"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        {selectedShipment ? (
          <>
            <Button variant="ghost" onClick={() => { setSelectedShipment(null); setActiveTab('shipments') }} className="gap-2 text-sm text-neutral-500 hover:text-[#0F172A] mb-5">
              <ArrowLeft className="w-4 h-4" />
              Back to Shipments
            </Button>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              <div className="lg:col-span-2 space-y-5">
                <Card className="border-neutral-200">
                  <CardContent className="p-5">
                    <div className="flex items-center justify-between mb-5">
                      <div>
                        <h3 className="text-lg font-bold text-[#0F172A]">{selectedShipment.id}</h3>
                        <p className="text-xs text-neutral-500">Order {selectedShipment.orderId}</p>
                      </div>
                      <Badge variant={statusConfig[selectedShipment.status].variant} className="text-xs px-3 py-1">
                        {statusConfig[selectedShipment.status].label}
                      </Badge>
                    </div>

                    <div className="relative">
                      {events.map((event, idx) => (
                        <div key={event.status} className="flex items-start gap-4 pb-8 last:pb-0 relative">
                          <div className="flex flex-col items-center">
                            <motion.div
                              initial={false}
                              animate={{
                                scale: event.active ? [1, 1.3, 1] : 1,
                                backgroundColor: event.completed ? '#10B981' : event.active ? '#F59E0B' : '#D4D4D4',
                              }}
                              transition={{ duration: event.active ? 0.5 : 0.2 }}
                              className={cn(
                                'w-8 h-8 rounded-full flex items-center justify-center z-10',
                                event.completed ? 'bg-[#10B981]' : event.active ? 'bg-[#F59E0B]' : 'bg-neutral-300',
                              )}
                            >
                              {event.completed ? (
                                <Check className="w-4 h-4 text-white" />
                              ) : event.active ? (
                                <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 1.5 }}>
                                  <div className="w-3 h-3 rounded-full bg-white" />
                                </motion.div>
                              ) : (
                                <div className="w-3 h-3 rounded-full bg-white/60" />
                              )}
                            </motion.div>
                            {idx < events.length - 1 && (
                              <div className={cn(
                                'w-[2px] h-full absolute top-8 left-4 -translate-x-1/2',
                                event.completed ? 'bg-[#10B981]' : 'bg-neutral-200',
                              )} />
                            )}
                          </div>
                          <div className="flex-1 pt-1.5">
                            <p className={cn(
                              'text-sm font-medium',
                              event.completed ? 'text-[#0F172A]' : event.active ? 'text-amber-600' : 'text-neutral-400',
                            )}>
                              {event.label}
                            </p>
                            <p className="text-xs text-neutral-400 mt-0.5">
                              {event.completed ? selectedShipment.date : event.active ? 'In progress...' : 'Pending'}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-4">
                <Card className="border-neutral-200">
                  <CardHeader className="pb-3">
                    <h4 className="text-sm font-semibold text-[#0F172A]">Estimated Delivery</h4>
                  </CardHeader>
                  <CardContent className="flex items-center gap-3">
                    <Calendar className="w-5 h-5 text-[#F59E0B]" />
                    <div>
                      <p className="text-sm font-medium text-[#0F172A]">{selectedShipment.estimatedDelivery}</p>
                      <p className="text-xs text-neutral-400">Expected arrival</p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-neutral-200">
                  <CardHeader className="pb-3">
                    <h4 className="text-sm font-semibold text-[#0F172A]">Carrier Contact</h4>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-sm font-medium text-[#0F172A]">{selectedShipment.carrier}</p>
                    <div className="flex items-center gap-2 text-xs text-neutral-500">
                      <Phone className="w-3.5 h-3.5" />
                      {selectedShipment.carrierPhone}
                    </div>
                    <div className="flex items-center gap-2 text-xs text-neutral-500">
                      <Mail className="w-3.5 h-3.5" />
                      {selectedShipment.carrierEmail}
                    </div>
                    <div className="flex items-center gap-2 text-xs text-neutral-500">
                      <MapPin className="w-3.5 h-3.5" />
                      Tracking: {selectedShipment.trackingNumber}
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-neutral-200">
                  <CardHeader className="pb-3">
                    <h4 className="text-sm font-semibold text-[#0F172A]">Package Details</h4>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center gap-2 text-xs">
                      <Weight className="w-3.5 h-3.5 text-neutral-400" />
                      <span className="text-neutral-500">Weight:</span>
                      <span className="text-[#0F172A] font-medium">{selectedShipment.weight}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs">
                      <Box className="w-3.5 h-3.5 text-neutral-400" />
                      <span className="text-neutral-500">Dimensions:</span>
                      <span className="text-[#0F172A] font-medium">{selectedShipment.dimensions}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs">
                      <Package className="w-3.5 h-3.5 text-neutral-400" />
                      <span className="text-neutral-500">Items:</span>
                      <span className="text-[#0F172A] font-medium">{selectedShipment.items}</span>
                    </div>
                  </CardContent>
                </Card>

                <Button variant="outline" className="w-full gap-2 text-xs" onClick={() => setSelectedShipment(null)}>
                  <RefreshCw className="w-3.5 h-3.5" />
                  Refresh Tracking
                </Button>
              </div>
            </div>
          </>
        ) : (
          <div className="text-center py-20">
            <div className="w-16 h-16 rounded-full bg-neutral-100 flex items-center justify-center mx-auto mb-4">
              <MapPin className="w-8 h-8 text-neutral-300" />
            </div>
            <h3 className="text-lg font-semibold text-[#0F172A]">Select a Shipment</h3>
            <p className="text-sm text-neutral-400 mt-1">Click on any shipment from the list to view tracking details</p>
            <Button
              variant="accent"
              className="mt-4 gap-2"
              onClick={() => setActiveTab('shipments')}
            >
              View Shipments
            </Button>
          </div>
        )}
      </motion.div>
    )
  }

  const renderTabContent = () => {
    switch (activeTab) {
      case 'shipments': return renderShipmentsTab()
      case 'pickups': return renderPickupsTab()
      case 'tracking': return renderTrackingTab()
    }
  }

  return (
    <PageTransition>
      <div className="min-h-screen bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 py-10 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold text-[#0F172A]">Logistics & Shipments</h1>
              <p className="text-sm text-neutral-500 mt-1">Manage your orders, pickups, and track deliveries</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-neutral-400">Active Shipments</p>
              <p className="text-2xl font-bold text-[#0F172A]">{mockShipments.filter(s => s.status !== 'delivered' && s.status !== 'failed').length}</p>
            </div>
          </div>

          {renderTabBar()}
          <AnimatePresence mode="wait">
            {renderTabContent()}
          </AnimatePresence>
        </div>
      </div>
    </PageTransition>
  )
}
