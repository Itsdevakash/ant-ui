import React, { useState } from 'react'
import '@ant-design/v5-patch-for-react-19';
import { Button, Card, Drawer, Modal, Skeleton, Spin } from 'antd';
import { DeleteFilled, DeleteOutlined, EditFilled, EditOutlined, LoginOutlined, MoreOutlined, SettingFilled, SettingOutlined } from '@ant-design/icons';

const App = () => {
  const [open, setOpen] = useState(false)
  const [openDrawer, setOpenDrawer] = useState(false)

  return (
    <div className='bg-gray-200 min-h-screen py-12'>
      <div className='w-9/12 mx-auto p-12 bg-white rounded-xl'>
        <h1 className='text-4xl font-bold'>Ant Design Buttons</h1>
        <div className='flex items-center gap-8 mt-8'>
          <Button 
            size='large' 
            type="primary" 
            className='!bg-rose-600' 
            icon={<LoginOutlined />}
            iconPosition='start'
          >Register now</Button>
        </div>

        <h1 className='text-4xl font-bold mt-12'>Ant Design Skeleton</h1>
        <div className='flex items-center gap-8 mt-8'>
          <Skeleton active />
        </div>

        <h1 className='text-4xl font-bold mt-12'>Ant Design Loader</h1>
        <div className='flex items-center gap-8 mt-8'>
          <Spin size='large' />
        </div>

        <h1 className='text-4xl font-bold mt-12'>Ant Design Modal</h1>
        <div className='flex items-center gap-8 mt-8'>
          <Button onClick={()=>setOpen(true)} size='large' type='primary' danger>Show modal</Button>
        </div>

        <h1 className='text-4xl font-bold mt-12'>Ant Design Drawer</h1>
        <div className='flex items-center gap-8 mt-8'>
          <Button onClick={()=>setOpenDrawer(true)} size='large' type='primary'>Show drawer</Button>
        </div>

        <h1 className='text-4xl font-bold mt-12'>Ant Design Card</h1>
        <div className='grid grid-cols-3 mt-8 gap-8'>
          {
            Array(20).fill(0).map((item, index)=>(
              <Card 
                key={index} 
                className='shadow-lg' 
                title="Dashboard" 
                extra={<MoreOutlined />}
                actions={[
                  <EditOutlined key="edit" className='!text-green-500' />,
                  <DeleteOutlined key="delete" className='!text-rose-500' />,
                  <SettingOutlined key="settings" className='!text-amber-500' />
                ]}
              >
                <Card.Meta 
                  title="Joh Doe"
                  description="Hello, I am new software developer in it field"
                />
              </Card>
            ))
          }
        </div>
      </div>
      <Modal open={open} title="Register now" onCancel={()=>setOpen(false)} onOk={()=>alert()}>
        <p className='text-gray-600'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Vero blanditiis illo culpa atque, ex totam accusantium explicabo non ratione aut aspernatur molestias iste et labore voluptatem aperiam earum neque iure.</p>
      </Modal>

      <Drawer placement="top" width="100%" open={openDrawer} onClose={()=>setOpenDrawer(false)} title="Register now">
        <p className='text-gray-600'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Vero blanditiis illo culpa atque, ex totam accusantium explicabo non ratione aut aspernatur molestias iste et labore voluptatem aperiam earum neque iure.</p>
      </Drawer>
    </div>
  )
}

export default App
