'use client'

import { getBezierPath, EdgeProps } from 'reactflow'

export function CustomEdge({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  style = {},
  markerEnd,
  animated = false,
}: EdgeProps) {
  const [edgePath, labelX, labelY] = getBezierPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
  })

  return (
    <>
      <path
        id={id}
        style={{
          stroke: animated ? '#4F46E5' : '#6B7280',
          strokeWidth: 2,
          fill: 'none',
          strokeDasharray: animated ? '5,5' : 'none',
          ...style,
        }}
        className="react-flow__edge-path"
        d={edgePath}
        markerEnd={markerEnd}
      />
      {animated && (
        <path
          d={edgePath}
          stroke="#4F46E5"
          strokeWidth={2}
          fill="none"
          strokeDasharray="5,5"
          style={{
            strokeDashoffset: '10',
            animation: 'dash 1s linear infinite',
          }}
        />
      )}
      <style jsx>{`
        @keyframes dash {
          to {
            stroke-dashoffset: 0;
          }
        }
      `}</style>
    </>
  )
}
